# Changelog

## [Unreleased]

## [0.2.18] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.17] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.16] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.15] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.14] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.13] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.2.12] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.11] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.2.10] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.2.9] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-eval-pack-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `eval_pack_lint` / `eval_grade` / `eval_summary` / `eval_pass_at_k` output on the shipped `samples/quickstart` pack (case-02 actual 12.34 vs expected 12.35 → `grade fail`; summary 2/3, pass@3 mean 0.9). `capture.json` and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines (zh / en / es / pt / hi) synced to 0.2.9. Generated banner/flow/demo images stay in docs/assets. No code/API change.

## [0.2.8] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.7] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.6] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.3] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.2] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.1] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.0] — 2026-11-13

### Breaking

- **Tool names no longer contain a dot.** The provider validates `tools[].name`
  against `^[a-zA-Z0-9_-]+$`; the 0.1.x names joined `eval` and the verb with a
  dot, so the provider rejected the whole `tools` array with
  `Invalid 'tools[N].name'` — the plugin registered, but no request carrying its
  tools could succeed. Rename on upgrade:

  | 0.1.x (two parts, dot) | 0.2.0 |
  |---|---|
  | `eval` + `pack_lint` | `eval_pack_lint` |
  | `eval` + `grade` | `eval_grade` |
  | `eval` + `summary` | `eval_summary` |
  | `eval` + `pass_at_k` | `eval_pass_at_k` |

- No aliases: the dotted names are gone, so prompts, scripts and permission
  rules must move to the underscore names from 0.1.x to 0.2.0. Nothing else
  changes — arguments, results and error codes are identical.
- Minor bump rather than a patch, per the compatibility promise that tool names
  are a stable API and breaking changes require a minor bump.

### Added

- Regression test `test/tool-name-wire.test.mjs`: every registered tool name
  must match `^[a-zA-Z0-9_-]+$`, contain no dot, keep the `eval_` namespace and
  be unique — so a dotted name can never ship again.

### Changed

- READMEs (five languages), `TROUBLESHOOTING.md`, the quickstart sample, the
  acceptance suite, the diagrams and their generator all use the underscore
  names, and the READMEs state the wire-name rule. Earlier entries here use the
  new spelling too, so a repository-wide search no longer finds dotted names.

## [0.1.0] — 2026-11-03

### Stable

- First non-alpha release: tool names and the CLI surface are covered by a
  compatibility promise (breaking changes require a minor bump).
- Ships a quickstart sample, a one-line prompt, a permission block and real captures.

## [0.1.0-alpha.12] — 2026-11-01

### Security / Fixes

- Release configuration hardening: wider host peer range and a build step before publish.


### Added

- `eval_pass_at_k`: unbiased pass@k estimator `1 - C(n-c,k)/C(n,k)` with exact binomials, plus the per-task and mean values. Verified by `node --test test/*.test.mjs` (12/12).

## [0.1.0] — 2026-11-01

### Added

- `eval_summary`: aggregate pass count, pass rate and failing task ids for a graded run, using the same grader as `eval_grade`.
- Canonical-JSON grading: object key order no longer changes the verdict; array order still matters.

Verified by `node --test test/*.test.mjs` (7/7).

## [0.1.0-alpha.7] — 2026-11-01

### Changed

- Documentation: five-language fixture/acceptance links now resolve on npm; added specific related-checker/tool links.
- Marketplace metadata: taxonomy category, archetype, domains and status; docs page now shows the same.
- Added a real terminal hero (and GIF for the active docs set) plus `TROUBLESHOOTING.md`.

All notable changes to `dsh-eval-pack` are documented here. The format follows Keep a Changelog; this project uses alpha versions.

## [0.1.0-alpha.6] — 2026-11-01

### Added

- Five-language READMEs: English, 简体中文, Español, Português, हिन्दी.
- Local workflow SVG at `docs/assets/dsh-eval-pack-flow.svg`.
- Family cross-links (domain index, checker family, `perrylink-dsh-kit`), compatibility, permissions, and related-work sections.
- Standard repository files: `SECURITY.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `icon.svg`.

### Changed

- README aligned with the PerryLink DSH checker/plugin family style; package remains public/synthetic, alpha, not GA.

## [Earlier]

Earlier alpha builds are available from npm and GitHub Releases; this file starts at the family-standard documentation wave.
