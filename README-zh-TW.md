# dsh-eval-pack

**把一小包評測樣本逐條按 JSON 精確比對，當場拿到通過率、失敗項和 pass@k。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-eval-pack 在 DeepSeek Harness 中的工具結果卡片截圖](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

### 裝完後第一句試試

> 我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？

## 簡介

`dsh-eval-pack` 是面向 DeepSeek Harness 的純本地確定性評測包校驗與評分外掛：提供 `eval_pack_lint`、`eval_grade`、`eval_summary` 與 `eval_pass_at_k` 四件 R0 唯讀工具，用於檢驗評測包結構、執行規範化 JSON 相等評分、彙總通過率並計算無偏 `pass@k`（`1 - C(n-c, k) / C(n, k)`）。

## 快速上手

1. 在 DeepSeek Harness 中安裝 `dsh-eval-pack`：

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. 確認掛載生效：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. 使用隨包附帶的合成樣例快速試跑，或在對話中直接首跑：

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## 核心能力

- **包結構校驗（`eval_pack_lint`）**：檢查 `pack.json` 的 `name`、`version`、`tasks` 非空及任務 ID 唯一性，傳回結構化錯誤碼陣列。
- **確定性 JSON 相等評分（`eval_grade`）**：遞迴規範化物件鍵序並保持陣列順序，逐位元組精確比對 `expected` 與 `actual`。
- **執行彙總（`eval_summary`）**：輸出 `total`、`passed`、`failed`、六位小數 `pass_rate` 與失敗任務 ID 清單。
- **精確無偏 `pass@k`（`eval_pass_at_k`）**：採用 BigInt 精確組合數計算逐任務 `pass_at_k` 與均值，非法採樣參數（`k > samples`、`correct > samples`）顯式報錯。

## 工作原理

![dsh-eval-pack 結構校驗、逐條對帳與彙總流程圖](docs/assets/dsh-eval-pack-flow-v5-light.svg)

四件工具均為純函式、R0 唯讀：輸入由工作階段讀取後作為參數傳入，依序完成結構校驗 → 規範化逐位元組比對 → 彙總通過率與無偏 `pass@k`，不修改原檔案、不發起網路請求亦不呼叫外部模型。

## 命令、工具與介面

| 工具 | 類型 | 風險 | 說明 |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | 模型工具 | R0 唯讀 | 校驗評測包 `name`、`version`、`tasks` 非空與任務 ID 唯一 |
| `eval_grade` | 模型工具 | R0 唯讀 | 單一樣本的確定性規範化 JSON 相等評分 |
| `eval_summary` | 模型工具 | R0 唯讀 | 彙總一次執行的通過數、通過率與失敗任務 ID |
| `eval_pass_at_k` | 模型工具 | R0 唯讀 | 計算無偏 `pass@k` 與均值 |

## 設定

完整工具入參說明見 [docs/configuration.md](docs/configuration.md)。本外掛不聲明外掛級設定鍵，安裝後即可直接呼叫全部四件工具。

## 安全邊界、權限與已知限制

- **聲明能力**：僅 `tools:register`；全部 4 件工具均為 R0 唯讀，無檔案寫入、無 HTTP/DNS/WebSocket 呼叫、無模型呼叫。
- **適用邊界**：面向公開或合成的小規模結構化評測集（建議單 JSON ≤ 1 MB），不做主觀打分、模糊匹配或真實 benchmark 執行器。
- **階段聲明**：目前為 alpha 驗證版本，僅基於公開/合成樣例校驗。

## 相容性

DSH `>=0.4.0-rc.1 <0.5.0-0`（相容 `0.4.1-alpha.1` PTC 預設模式） · Node `^24.22.3 || >=26.13.1` · 零執行期依賴

## 擴展與進階

- 在 CI 或回歸腳本中使用 `node samples/quickstart/run.mjs --json` 產出規範化 JSON，並與金標 `samples/quickstart/expected/result.json` 比對。

## FAQ

- **物件欄位順序不同會被判錯嗎？** 不會，`eval_grade` 會遞迴排序物件鍵；但陣列順序、數值精度與字串大小寫嚴格比對。
- **它會幫我自動跑被測模型嗎？** 不會，本外掛只做確定性校驗、評分與統計彙總。
- **需要設定 API Key 嗎？** 不需要，純本地計算、完全離線執行。

## 生態與互操作

`dsh-eval-pack` 屬於 PerryLink DSH 外掛家族，可與測試與資料核驗外掛組合用於回歸評估；全家族外掛目錄見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```sh
pnpm install
pnpm run check
```

授權條款：[Apache-2.0](LICENSE)。
