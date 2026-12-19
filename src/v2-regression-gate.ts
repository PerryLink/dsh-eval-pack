export interface EvalRunMetrics {
  baselineTokens: number;
  candidateTokens: number;
  baselineCacheHitRate: number;
  candidateCacheHitRate: number;
  baselineLatencyMs: number;
  candidateLatencyMs: number;
}

export interface RegressionGateResult {
  passed: boolean;
  tokenInflationPct: number;
  cacheHitDropPct: number;
  violations: string[];
}

export const MAX_TOKEN_INFLATION_PCT = 15;
export const MAX_CACHE_HIT_DROP_PCT = 10;

/**
 * Deterministic PR regression gate for context bloat (>15%) and Prompt Cache busts.
 */
export function evaluateEvalRegressionGate(metrics: EvalRunMetrics): RegressionGateResult {
  const violations: string[] = [];
  const tokenInflationPct =
    metrics.baselineTokens > 0
      ? ((metrics.candidateTokens - metrics.baselineTokens) / metrics.baselineTokens) * 100
      : 0;
  const cacheHitDropPct = (metrics.baselineCacheHitRate - metrics.candidateCacheHitRate) * 100;

  if (tokenInflationPct > MAX_TOKEN_INFLATION_PCT) {
    violations.push(
      `context_token_inflation:${tokenInflationPct.toFixed(1)}%>${MAX_TOKEN_INFLATION_PCT}%`,
    );
  }
  if (cacheHitDropPct > MAX_CACHE_HIT_DROP_PCT) {
    violations.push(
      `prompt_cache_hit_drop:${cacheHitDropPct.toFixed(1)}%>${MAX_CACHE_HIT_DROP_PCT}%`,
    );
  }

  return {
    passed: violations.length === 0,
    tokenInflationPct,
    cacheHitDropPct,
    violations,
  };
}
