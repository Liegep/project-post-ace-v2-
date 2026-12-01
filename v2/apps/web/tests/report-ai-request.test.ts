import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { analyzeAdminReport, extractAdminReportMetrics, ApiRequestTimeoutError } from '../src/api';
import { REPORT_AI_BROWSER_TIMEOUT_MS, REPORT_AI_MAX_TIMEOUT_MS, REPORT_EXTRACTION_BROWSER_TIMEOUT_MS } from '../../../shared/report-ai-timeouts.mjs';
const snapshot = { title: 'Synthetic', periodStart: '2026-10-01', periodEnd: '2026-10-31', metrics: {}, highlights: [], evidenceUrls: [], notes: 'Saved manual notes' } as unknown as Parameters<typeof analyzeAdminReport>[2];
const analyze = () => analyzeAdminReport('synthetic-client', 'synthetic-report', snapshot);
const response = (value: unknown, status = 200) => new Response(JSON.stringify(value), { status });
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
function delayed(ms: number, value: unknown) {
  const fetcher = vi.fn((_url: unknown, init?: RequestInit) => new Promise<Response>((resolve, reject) => {
    const timer = setTimeout(() => resolve(response(value)), ms);
    init?.signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); });
  }));
  vi.stubGlobal('fetch', fetcher); return fetcher;
}
describe('real report HTTP functions with virtual time, no network', () => {
  it.each([25_000, 44_000, REPORT_AI_MAX_TIMEOUT_MS + 1_000])('analysis completes at %i ms, beyond old 20s deadline, exactly one POST', async ms => {
    const fetcher = delayed(ms, { analysis: { executiveSummary: 'Synthetic result' }, contextHash: 'synthetic' });
    const request = analyze(); let done = false; request.then(() => { done = true; });
    await vi.advanceTimersByTimeAsync(20_001); expect(done).toBe(false); expect(fetcher).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(ms - 20_001);
    expect((await request).analysis.executiveSummary).toBe('Synthetic result'); expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it('capture extraction completes after 20s and before its API + delivery budget', async () => {
    const fetcher = delayed(29_000, { metrics: {}, highlights: [] });
    const request = extractAdminReportMetrics('synthetic', ['/api/uploads/abc-123.webp']);
    await vi.advanceTimersByTimeAsync(29_000); await expect(request).resolves.toEqual({ metrics: {}, highlights: [] }); expect(fetcher).toHaveBeenCalledTimes(1);
    expect(REPORT_EXTRACTION_BROWSER_TIMEOUT_MS).toBe(40_000);
  });
  it('browser deadline aborts only once, late delivery cannot become a result, no automatic retry', async () => {
    const fetcher = delayed(REPORT_AI_BROWSER_TIMEOUT_MS + 10_000, { analysis: {} });
    const request = analyze(); const failure = request.catch(error => error);
    await vi.advanceTimersByTimeAsync(REPORT_AI_BROWSER_TIMEOUT_MS);
    expect(await failure).toBeInstanceOf(ApiRequestTimeoutError); expect((await failure).message).toMatch(/pode ainda estar processando/);
    await vi.advanceTimersByTimeAsync(300_000); expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it.each([
    [502, { code: 'ai_authentication', message: 'PRIVATE' }, /autenticar/],
    [401, { message: 'PRIVATE' }, /sessão/],
    [403, { message: 'PRIVATE' }, /sessão/],
    [429, { code: 'ai_rate_limit' }, /limite de uso/],
    [503, { message: 'PRIVATE' }, /indisponível/],
    [500, null, /indisponível/],
    [504, null, /pode ainda estar processando/],
  ] as const)('server/proxy HTTP %i has a safe specific message and no retry', async (status, payload, message) => {
    const fetcher = vi.fn(async () => payload ? response(payload, status) : new Response('<html>proxy failure PRIVATE</html>', { status })); vi.stubGlobal('fetch', fetcher);
    await expect(analyze()).rejects.toThrow(message); await vi.advanceTimersByTimeAsync(300_000); expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it('invalid successful HTTP response is sanitized and never retried', async () => {
    const fetcher = vi.fn(async () => new Response('<html>PRIVATE</html>', { status: 200 })); vi.stubGlobal('fetch', fetcher);
    await expect(analyze()).rejects.toThrow(/resposta inválida/); expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it('network failure is explicit; regeneration remains a separate user request', async () => {
    const fetcher = vi.fn().mockRejectedValueOnce(new TypeError('PRIVATE NETWORK')).mockResolvedValueOnce(response({ analysis: {}, contextHash: 'new' })); vi.stubGlobal('fetch', fetcher);
    await expect(analyze()).rejects.toThrow(/conectar ao servidor/); expect(fetcher).toHaveBeenCalledTimes(1);
    await analyze(); expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
