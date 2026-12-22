# dsh-eval-pack 配置与工具参数参考

`dsh-eval-pack` 不声明插件级配置键；安装后自动挂载全部 4 件 R0 只读工具，所有控制项均在工具调用参数中传入。

| 工具 | 参数说明 | 说明 |
| :--- | :--- | :--- |
| `eval_pack_lint` | `pack`（`name`、`version`、`tasks[]`） | 校验评测包结构与任务 ID 唯一性 |
| `eval_grade` | `expected`、`actual` | 递归规范化对象键序并做确定性 JSON 相等判定 |
| `eval_summary` | `cases[]`、`results[]` | 汇总 `total`、`passed`、`failed`、`pass_rate` 与失败 ID |
| `eval_pass_at_k` | `sampling[]`（`samples`、`correct`）、`k` | 使用 BigInt 组合数计算无偏 `pass@k` 与均值 |
