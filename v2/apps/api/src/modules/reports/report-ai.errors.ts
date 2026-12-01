import { AiProviderError, ResponsesError } from '../../lib/openai-responses.js';

export class ReportAnalysisError extends Error {
  constructor(public code: string, public statusCode: number, message: string) { super(message); }
}
// Report-only mapping: never expose provider bodies or change Brand Brain errors.
export function reportAiError(error: unknown, fallback = 'provider_error'): ReportAnalysisError {
  if (error instanceof ReportAnalysisError) return error;
  const known = error instanceof ResponsesError || error instanceof AiProviderError;
  const metadata = known ? error.metadata : {};
  if (metadata.providerHttpStatus === 401 || metadata.providerHttpStatus === 403 || metadata.failureReason === 'invalid_api_key') {
    return new ReportAnalysisError('ai_authentication', 502, 'A IA não conseguiu autenticar a configuração do serviço. Peça à administração para verificar a integração.');
  }
  if (metadata.providerHttpStatus === 429 || ['rate_limit_exceeded', 'insufficient_quota'].includes(metadata.failureReason ?? '')) {
    return new ReportAnalysisError('ai_rate_limit', 429, 'O limite de uso da IA foi atingido. Aguarde e, se persistir, peça à administração para verificar a quota.');
  }
  const code = known ? error.code : fallback;
  if (code === 'timeout') return new ReportAnalysisError(code, 504, 'A IA excedeu o tempo limite. Nenhuma nova tentativa foi feita automaticamente.');
  if (['provider_error', 'unavailable'].includes(code)) return new ReportAnalysisError(code, 503, 'O serviço de IA está indisponível. Tente novamente mais tarde.');
  const messages: Record<string, string> = {
    incomplete: 'A resposta da IA ficou incompleta. Revise os dados antes de regenerar.',
    refusal: 'A IA não pôde atender a esta solicitação. Revise os dados antes de regenerar.',
  };
  return new ReportAnalysisError(code, 502, messages[code] ?? 'A IA retornou uma análise que não pôde ser validada. A prévia anterior e as observações foram preservadas.');
}
