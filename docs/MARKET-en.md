# Eval Pack Lint & Grader (`dsh-eval-pack`)

A purely local, deterministic eval-pack linter and exact JSON equality grader for DeepSeek Harness (DSH). Exposes four R0 read-only tools — `eval_pack_lint`, `eval_grade`, `eval_summary`, and `eval_pass_at_k` — to validate pack schemas, grade cases canonically, summarize pass rates, and compute exact unbiased `pass@k` (`1 - C(n-c, k) / C(n, k)`).

![dsh-eval-pack real tool-result card](assets/dsh-eval-pack-tool-card-2026-12-13.png)

## Core Capabilities

- **Pack structure lint (`eval_pack_lint`)**: Checks `name`, `version`, non-empty `tasks`, and unique task IDs in `pack.json`, returning structured error codes.
- **Canonical JSON equality (`eval_grade`)**: Recursively sorts object keys while preserving array order, then performs exact byte-level comparison between `expected` and `actual`.
- **Run summary (`eval_summary`)**: Computes `total`, `passed`, `failed`, six-decimal `pass_rate`, and failing task IDs.
- **Exact unbiased `pass@k` (`eval_pass_at_k`)**: Uses BigInt binomials for exact per-task and mean `pass@k`, rejecting invalid inputs (`k > samples`, `correct > samples`).

## Try This First After Install

> Run the bundled sample eval: out of the 3 cases, how many passed, which one failed, and what is pass@3?

Bundled sample inputs live in `samples/quickstart/input` (expected output in `samples/quickstart/expected/result.json`).

## Security Boundaries & Permissions

- **Zero side effects (R0 read-only)**: Zero file writes, zero network egress, zero LLM calls, and no API key required.
- **Scope**: Designed for small public or synthetic structured eval packs (recommended ≤ 1 MB per JSON); does not execute target models or perform fuzzy/LLM-as-judge grading.
