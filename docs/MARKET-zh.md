# Eval pack 校验与评分（`dsh-eval-pack`）

面向 DeepSeek Harness（DSH）的纯本地确定性评测包校验与评分插件。提供 `eval_pack_lint`、`eval_grade`、`eval_summary` 与 `eval_pass_at_k` 四件 R0 只读工具，逐条按规范化 JSON 精确比对，即时输出通过率、失败项与无偏 `pass@k`（`1 - C(n-c, k) / C(n, k)`）。

![dsh-eval-pack 工具结果卡片截图](assets/dsh-eval-pack-tool-card-2026-12-13.png)

## 核心能力

- **包结构校验（`eval_pack_lint`）**：检查 `pack.json` 的 `name`、`version`、`tasks` 非空及任务 ID 唯一性，返回结构化错误码数组。
- **确定性 JSON 相等评分（`eval_grade`）**：递归规范化对象键序并保持数组顺序，对 `expected` 与 `actual` 做逐字节精确比对。
- **运行汇总（`eval_summary`）**：输出 `total`、`passed`、`failed`、六位小数 `pass_rate` 与失败任务 ID 清单。
- **精确无偏 `pass@k`（`eval_pass_at_k`）**：基于 BigInt 精确组合数计算逐任务 `pass_at_k` 与均值，非法采样参数显式报错。

## 装完后第一句试试

> 我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？

随包样例位于 `samples/quickstart/input`（预期结果见 `samples/quickstart/expected/result.json`）。

## 安全边界与权限

- **零副作用 R0 只读**：无文件写入、无网络请求、无模型调用，无需 API Key。
- **适用边界**：面向公开或合成的小规模结构化评测集（建议单 JSON ≤ 1 MB），不做主观打分、模糊匹配或真实被测模型执行器。
