# dsh-eval-pack

**把一小包评测样本逐条按 JSON 精确比对，当场拿到通过率、失败项和 pass@k。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

![dsh-eval-pack 在 DeepSeek Harness 中的真实工具结果卡片截图](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

*真实截图（2026-12-13，DSH `dsh-v0.3.0-rc.1`）：Web UI 中 `eval_grade` 对 `case-02`（`12.34` vs `12.35`）返回 `grade fail`，同轮串联 `eval_pack_lint`、`eval_summary`（2/3）与 `eval_pass_at_k`（pass@3 均值 0.9）。*


### 装完后第一句试试

> 我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？

## 简介

`dsh-eval-pack` 是面向 DeepSeek Harness 的纯本地确定性评测包校验与评分插件：提供 `eval_pack_lint`、`eval_grade`、`eval_summary` 与 `eval_pass_at_k` 四件 R0 只读工具，用于检验评测包结构、执行规范化 JSON 相等评分、汇总通过率并计算无偏 `pass@k`（`1 - C(n-c, k) / C(n, k)`）。

## 快速上手

1. 在 DeepSeek Harness 中安装 `dsh-eval-pack`：

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. 确认挂载生效：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. 使用随包附带的合成样例快速试跑，或在对话中直接首跑：

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

**首跑对话示例**：*「用 `eval_pack_lint` 校验 `pack.json` 的结构，并用 `eval_grade` 比对 `expected` 与 `actual` 的输出差异。」*


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **包结构校验（`eval_pack_lint`）**：检查 `pack.json` 的 `name`、`version`、`tasks` 非空及任务 ID 唯一性，返回结构化错误码数组。
- **确定性 JSON 相等评分（`eval_grade`）**：递归规范化对象键序并保持数组顺序，逐字节精确比对 `expected` 与 `actual`。
- **运行汇总（`eval_summary`）**：输出 `total`、`passed`、`failed`、六位小数 `pass_rate` 与失败任务 ID 清单。
- **精确无偏 `pass@k`（`eval_pass_at_k`）**：采用 BigInt 精确组合数计算逐任务 `pass_at_k` 与均值，非法采样参数（`k > samples`、`correct > samples`）显式报错。

## 工作原理

![dsh-eval-pack 结构校验、逐条对账与汇总流程图](docs/assets/dsh-eval-pack-flow-v5-light.svg)

四件工具均为纯函数、R0 只读：输入由会话读取后作为参数传入，依次完成结构校验 → 规范化逐字节比对 → 汇总通过率与无偏 `pass@k`，不修改原文件、不发起网络请求也不调用外部模型。

## 命令、工具与界面

| 工具 | 类型 | 风险 | 说明 |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | 模型工具 | R0 只读 | 校验评测包 `name`、`version`、`tasks` 非空与任务 ID 唯一 |
| `eval_grade` | 模型工具 | R0 只读 | 单个样本的确定性规范化 JSON 相等评分 |
| `eval_summary` | 模型工具 | R0 只读 | 汇总一次运行的通过数、通过率与失败任务 ID |
| `eval_pass_at_k` | 模型工具 | R0 只读 | 计算无偏 `pass@k` 与均值 |

## 配置

完整工具入参说明见 [docs/configuration.md](docs/configuration.md)。本插件不声明插件级配置键，安装后即可直接调用全部四件工具。

## 安全边界、权限与已知限制

- **声明能力**：仅 `tools:register`；全部 4 件工具均为 R0 只读，无文件写入、无 HTTP/DNS/WebSocket 调用、无模型调用。
- **适用边界**：面向公开或合成的小规模结构化评测集（建议单 JSON ≤ 1 MB），不做主观打分、模糊匹配或真实 benchmark 运行器。
- **阶段声明**：当前为 alpha 验证版本，仅基于公开/合成样例校验。

## 兼容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 零运行时依赖 · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**6,139**（2026-10-31 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-eval-pack)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 在 CI 或回归脚本中使用 `node samples/quickstart/run.mjs --json` 产出规范化 JSON，并与金标 `samples/quickstart/expected/result.json` 比对。

## FAQ

- **对象字段顺序不同会被判错吗？** 不会，`eval_grade` 会递归排序对象键；但数组顺序、数字精度与字符串大小写严格比对。
- **它会帮我自动跑被测模型吗？** 不会，本插件只做确定性校验、评分与统计汇总。
- **需要配置 API Key 吗？** 不需要，纯本地计算、完全离线运行。

## 生态与互操作

`dsh-eval-pack` 属于 PerryLink DSH 插件家族，可与测试与数据核验插件组合用于回归评估；全家族 99 款插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm run check
```

许可证：[Apache-2.0](LICENSE)。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-eval-pack) · [Gitee](https://gitee.com/perrylink/dsh-eval-pack) · [npm](https://www.npmjs.com/package/dsh-eval-pack)
<!-- /automd:footer -->
