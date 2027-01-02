# dsh-eval-pack

**Compare a small eval pack case by case with exact JSON equality and get the pass rate, failing IDs, and pass@k on the spot.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

![dsh-eval-pack real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

*Real screenshot (2026-12-13, DSH `dsh-v0.3.0-rc.1`): `eval_grade` reporting `grade fail` for `case-02` (`12.34` vs `12.35`) alongside `eval_pack_lint`, `eval_summary` (2/3), and `eval_pass_at_k` (pass@3 mean 0.9).*

## Overview

`dsh-eval-pack` is a purely local, deterministic eval-pack linter and exact JSON equality grader for DeepSeek Harness. It exposes four R0 read-only tools (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) to validate pack schemas, grade cases canonically, summarize pass rates, and compute unbiased `pass@k` (`1 - C(n-c, k) / C(n, k)`).

## Quick Start

1. Install `dsh-eval-pack` into your DeepSeek Harness profile:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. Verify the mounted row:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. Run the bundled synthetic quickstart sample, or try it directly in chat:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

**First-run chat prompt:** *"Lint `pack.json` with `eval_pack_lint`, then run `eval_grade` to compare `expected` vs `actual` outputs."*

## Core Capabilities

- **Pack structure lint (`eval_pack_lint`)**: Validates `name`, `version`, non-empty `tasks`, and unique task IDs.
- **Canonical JSON equality (`eval_grade`)**: Recursively sorts object keys while preserving array order, then performs exact byte comparison between `expected` and `actual`.
- **Run summary (`eval_summary`)**: Computes `total`, `passed`, `failed`, six-decimal `pass_rate`, and failing task IDs.
- **Exact unbiased `pass@k` (`eval_pass_at_k`)**: Uses BigInt binomials for exact per-task and mean `pass@k`, rejecting invalid inputs (`k > samples`, `correct > samples`).

## How It Works

![dsh-eval-pack lint, canonical comparison, and summary pipeline](docs/assets/dsh-eval-pack-flow-v5-light.svg)

All four tools are pure R0 read-only functions: JSON payloads are passed in via tool arguments, canonically normalized, graded, and summarized in memory with zero file writes, zero network calls, and zero LLM invocations.

## Commands, Tools & UI

| Tool | Kind | Risk | Description |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | Model tool | R0 read-only | Validate pack `name`, `version`, non-empty `tasks`, and unique task IDs |
| `eval_grade` | Model tool | R0 read-only | Deterministic canonical JSON equality grading for a single case |
| `eval_summary` | Model tool | R0 read-only | Summarize pass count, pass rate, and failing task IDs for a run |
| `eval_pass_at_k` | Model tool | R0 read-only | Compute unbiased `pass@k` and mean across sampling counts |

## Configuration

See [docs/configuration.md](docs/configuration.md) for tool parameter schemas. This plugin declares no plugin-level configuration keys.

## Security Boundaries, Permissions & Known Limitations

- **Declared capability**: `tools:register` only; zero file writes, zero network egress, zero LLM calls.
- **Scope**: Built for small public or synthetic structured eval packs (recommended ≤ 1 MB per JSON); does not run target models or perform fuzzy/LLM-as-judge grading.
- **Maturity**: Alpha status validated on public/synthetic fixtures.

## Compatibility

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **6,139** (2026-10-31 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-eval-pack); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Run `node samples/quickstart/run.mjs --json` in CI scripts to generate canonical JSON reports and diff against `samples/quickstart/expected/result.json`.

## FAQ

- **Does object key order fail grading?** No—object keys are recursively sorted, while array order, numeric precision, and string casing are compared strictly.
- **Does it execute the model under test?** No; it only lints, grades, and summarizes provided JSON outputs.
- **Does it require any API key?** No; it runs 100% locally and offline.

## Ecosystem & Interoperability

`dsh-eval-pack` is part of the PerryLink DSH plugin family and composes cleanly with testing and data-quality plugins. See [docs/family.md](docs/family.md) for the full 99-plugin catalog.

## Development & License

```sh
pnpm install
pnpm run check
```

License: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-eval-pack) · [Gitee](https://gitee.com/perrylink/dsh-eval-pack) · [npm](https://www.npmjs.com/package/dsh-eval-pack)
<!-- /automd:footer -->
