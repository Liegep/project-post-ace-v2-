// Browser budgets cover the API maximum plus delivery overhead. Proxy limits
// are deployment-specific: a proxy timeout is an error, never a retry trigger.
export const REPORT_AI_MAX_TIMEOUT_MS = 120_000;
export const REPORT_AI_BROWSER_TIMEOUT_MS = REPORT_AI_MAX_TIMEOUT_MS + 10_000;
export const REPORT_EXTRACTION_TIMEOUT_MS = 30_000;
export const REPORT_EXTRACTION_BROWSER_TIMEOUT_MS = REPORT_EXTRACTION_TIMEOUT_MS + 10_000;
