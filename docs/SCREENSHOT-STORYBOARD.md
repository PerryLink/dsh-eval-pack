# Screenshot Storyboard — `dsh-eval-pack`

## Existing Visual Assets (Preserved)

1. **`docs/assets/dsh-eval-pack-tool-card-2026-12-13.png`**
   - **Role**: Primary hero visual in `README*.md` and `docs/MARKET-{zh,en}.md`.
   - **Focus**: Real DSH Web UI tool card showing `eval_grade` reporting `grade fail` on `case-02` (`12.34` vs `12.35`) alongside `eval_pack_lint`, `eval_summary` (2/3), and `eval_pass_at_k` (pass@3 mean 0.9).
2. **`docs/assets/quickstart.png`**
   - **Role**: Quickstart verification output for `samples/quickstart/input`.
3. **`docs/assets/dsh-eval-pack-flow-v5-light.svg`** (and dark/v1/capability/hero `.webp`/`.png`/`.gif` assets)
   - **Role**: Pipeline diagram illustrating pure R0 read-only structure lint → canonical JSON equality grading → pass-rate & unbiased `pass@k` summary.

## Planned Capture / Refresh Guidelines

- **Viewport**: 1440×900 desktop window, light theme, synthetic quickstart fixtures only (`samples/quickstart/input`).
- **Shot A (Tool Card Chain)**: Prompt `"我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？"` showing all 4 R0 tool cards in a single run.
- **Shot B (CLI Regression Check)**: `node samples/quickstart/run.mjs --check` matching `samples/quickstart/expected/result.json`.
