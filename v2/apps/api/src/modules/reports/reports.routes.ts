import { REPORT_EXTRACTION_TIMEOUT_MS } from "../../../../../shared/report-ai-timeouts.mjs";
import { ReportAnalysisError, reportAiError } from "./report-ai.errors.js";
import type { StructuredProvider, ResponsesProvider } from "../../lib/openai-responses.js";
import { analyzeReport, loadAnalysisSources } from "./report-analysis.service.js";
import { reportAnalysisRequestSchema } from "./report-analysis.schemas.js";
import { openAiResponses } from "../../lib/openai-responses.js";
import type { FastifyPluginAsync } from "fastify";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { assertClientAccess, assertSuperAdmin } from "../auth/auth.access.js";
import { findClientPermissionsByAccountId } from "../clients/clients.repository.js";
import { findMetaPublishDestination } from "../meta/meta.repository.js";
import { getUploadDirectory } from "../uploads/uploads.routes.js";
import { createReportSchema, updateReportSchema } from "./reports.schemas.js";
import { createReport, deleteReport, findReport, listReports, publishReport, updateReport } from "./reports.repository.js";

async function ownedReport(app: Parameters<FastifyPluginAsync>[0], clientAccountId: string, reportId: string, publishedOnly = false) { const report = await findReport(app.db, reportId); if (!report || report.clientAccountId !== clientAccountId || (publishedOnly && report.status !== "published")) throw app.httpErrors.notFound("Relatório não encontrado nesta conta."); return report; }

async function reportDestinationSnapshot(app: Parameters<FastifyPluginAsync>[0], clientAccountId: string, destinationId: string | null | undefined) {
  if (!destinationId) return { metaDestinationId: null, metaDestinationName: null };
  const destination = await findMetaPublishDestination(app.db, destinationId, clientAccountId);
  if (!destination) throw app.httpErrors.badRequest("O destino Meta selecionado não pertence a este cliente.");
  return { metaDestinationId: destination.id, metaDestinationName: destination.name };
}

const extractionSchema = { type: "object", additionalProperties: false, required: ["metrics", "highlights"], properties: { metrics: { type: "object", additionalProperties: false, required: ["instagram", "facebook"], properties: { instagram: { type: "object", additionalProperties: false, required: ["reach", "impressions", "engagement", "followers", "visits", "clicks"], properties: { reach: { type: "number" }, impressions: { type: "number" }, engagement: { type: "number" }, followers: { type: "number" }, visits: { type: "number" }, clicks: { type: "number" } } }, facebook: { type: "object", additionalProperties: false, required: ["reach", "impressions", "engagement", "followers", "visits", "clicks"], properties: { reach: { type: "number" }, impressions: { type: "number" }, engagement: { type: "number" }, followers: { type: "number" }, visits: { type: "number" }, clicks: { type: "number" } } } } }, highlights: { type: "array", maxItems: 6, items: { type: "object", additionalProperties: false, required: ["channel", "title", "value"], properties: { channel: { type: "string", enum: ["instagram", "facebook"] }, title: { type: "string" }, value: { type: "number" } } } } } } as const;

async function extractWithOpenAi(app: Parameters<FastifyPluginAsync>[0], evidenceUrls: string[], provider: StructuredProvider = openAiResponses()) {
  if (!app.appEnv.OPENAI_API_KEY) throw app.httpErrors.badRequest("A leitura por IA ainda não foi configurada. Adicione OPENAI_API_KEY ao arquivo .env da API.");
  if (!evidenceUrls.length || evidenceUrls.length > 4) throw app.httpErrors.badRequest("Envie de uma a quatro capturas para análise.");
  const images = await Promise.all(evidenceUrls.map(async (url) => { const match = /^\/api\/uploads\/([a-f0-9-]+\.webp)$/.exec(url); if (!match) throw app.httpErrors.badRequest("Uma das imagens enviadas não é válida."); const data = await readFile(path.join(getUploadDirectory(app.appEnv.UPLOAD_DIR), match[1])); return { type: "input_image", image_url: `data:image/webp;base64,${data.toString("base64")}`, detail: "high" }; }));
  try {
    const result = await provider({ apiKey: app.appEnv.OPENAI_API_KEY, model: "gpt-4.1-mini", timeoutMs: REPORT_EXTRACTION_TIMEOUT_MS, maxOutputTokens: 3000, name: "report_metrics", schema: extractionSchema, input: [{ role: "user", content: [{ type: "input_text", text: "Leia estas capturas do Meta Business Suite. Extraia apenas números claramente visíveis. Não estime: use 0 quando uma métrica não estiver nas capturas. Para alcance, converta '33,5 mil' em 33500. Retorne também até seis conteúdos em destaque que estiverem visíveis." }, ...images] }] });
    return result.value;
  } catch (error) { throw reportAiError(error); }
}

export const reportRoutes: FastifyPluginAsync<{ analysisProvider?: ResponsesProvider; extractionProvider?: StructuredProvider }> = async (app, options) => {
  // Scoped to this API instance. No automatic retries or retained report content.
  const active = new Set<string>();
  async function once<T>(key: string, work: () => Promise<T>): Promise<T> {
    if (active.has(key)) throw new ReportAnalysisError('ai_busy', 409, 'Já há uma solicitação de IA em andamento. Aguarde antes de regenerar.');
    active.add(key);
    try { return await work(); } finally { active.delete(key); }
  }
  app.post("/clients/:clientAccountId/reports/:reportId/ai-analysis", async request => {
    assertSuperAdmin(request);
    const { clientAccountId, reportId } = request.params as { clientAccountId: string; reportId: string };
    const report = await ownedReport(app, clientAccountId, reportId);
    const body = reportAnalysisRequestSchema.safeParse(request.body ?? {});
    if (!body.success) throw app.httpErrors.badRequest("Dados do relatório inválidos para análise.");
    return once(`analysis:${clientAccountId}:${reportId}`, () => analyzeReport({ report, snapshot: body.data.snapshot, config: app.appEnv,
      sources: () => loadAnalysisSources(app.db, { ...report, periodStart: body.data.snapshot?.periodStart ?? report.periodStart, metaDestinationId: body.data.snapshot ? body.data.snapshot.metaDestinationId ?? null : report.metaDestinationId }),
      provider: options.analysisProvider, log: entry => app.log.info(entry, `Report AI analysis ${JSON.stringify(entry)}`) }));
  });
  app.get("/clients/:clientAccountId/reports", async (request) => { assertSuperAdmin(request); const p = request.params as { clientAccountId: string }; return { items: await listReports(app.db, p.clientAccountId) }; });
  app.post("/clients/:clientAccountId/reports", async (request) => { assertSuperAdmin(request); const p = request.params as { clientAccountId: string }; const input = createReportSchema.parse(request.body); const snapshot = await reportDestinationSnapshot(app, p.clientAccountId, input.metaDestinationId); return { report: await createReport(app.db, p.clientAccountId, request.auth!.user.id, { ...input, ...snapshot }) }; });
  app.post("/clients/:clientAccountId/reports/extract", async (request) => { assertSuperAdmin(request); const body = request.body as { evidenceUrls?: unknown }; if (!Array.isArray(body.evidenceUrls) || !body.evidenceUrls.every((item) => typeof item === "string")) throw app.httpErrors.badRequest("Envie as capturas para análise."); const { clientAccountId } = request.params as { clientAccountId: string }; return once(`extract:${clientAccountId}`, () => extractWithOpenAi(app, body.evidenceUrls as string[], options.extractionProvider)); });
  app.patch("/clients/:clientAccountId/reports/:reportId", async (request) => { assertSuperAdmin(request); const p = request.params as { clientAccountId: string; reportId: string }; const current = await ownedReport(app, p.clientAccountId, p.reportId); const input = updateReportSchema.parse(request.body); let snapshot = {}; if (input.metaDestinationId !== undefined) snapshot = input.metaDestinationId === current.metaDestinationId ? { metaDestinationId: current.metaDestinationId, metaDestinationName: current.metaDestinationName } : await reportDestinationSnapshot(app, p.clientAccountId, input.metaDestinationId); return { report: await updateReport(app.db, p.reportId, { ...input, ...snapshot }) }; });
  app.post("/clients/:clientAccountId/reports/:reportId/publish", async (request) => { assertSuperAdmin(request); const p = request.params as { clientAccountId: string; reportId: string }; await ownedReport(app, p.clientAccountId, p.reportId); return { report: await publishReport(app.db, p.reportId) }; });
  app.delete("/clients/:clientAccountId/reports/:reportId", async (request) => { assertSuperAdmin(request); const p = request.params as { clientAccountId: string; reportId: string }; await ownedReport(app, p.clientAccountId, p.reportId); return { ok: await deleteReport(app.db, p.reportId) }; });
  app.get("/portal/accounts/:clientAccountId/reports", async (request) => { const p = request.params as { clientAccountId: string }; assertClientAccess(request, p.clientAccountId, ["admin", "colaborador", "cliente"]); const permissions = await findClientPermissionsByAccountId(app.db, p.clientAccountId); if (!permissions?.allowClientViewReports) throw app.httpErrors.forbidden("Relatórios não estão liberados para este cliente."); const reports = await listReports(app.db, p.clientAccountId, true); return { items: reports.map((report) => ({ ...report, metaDestinationId: null })) }; });
};
