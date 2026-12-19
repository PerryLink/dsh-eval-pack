import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateEvalRegressionGate } from '../lib/v2-regression-gate.js';

test('evaluateEvalRegressionGate blocks >15% context inflation or >10% cache hit drop', () => {
  const ok = evaluateEvalRegressionGate({
    baselineTokens: 1000,
    candidateTokens: 1100,
    baselineCacheHitRate: 0.85,
    candidateCacheHitRate: 0.82,
    baselineLatencyMs: 500,
    candidateLatencyMs: 520,
  });
  assert.equal(ok.passed, true);

  const bad = evaluateEvalRegressionGate({
    baselineTokens: 1000,
    candidateTokens: 1250,
    baselineCacheHitRate: 0.85,
    candidateCacheHitRate: 0.60,
    baselineLatencyMs: 500,
    candidateLatencyMs: 700,
  });
  assert.equal(bad.passed, false);
  assert.equal(bad.violations.length, 2);
});
