# dsh-eval-pack

**小さな評価パックをケースごとに厳密な JSON 一致で比較し、合格率・失敗 ID・pass@k をその場で算出します。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-eval-pack ツール結果カード](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

## 概要

`dsh-eval-pack` は DeepSeek Harness 向けの完全ローカル決定論的評価パック検査・厳密 JSON 一致グレーダープラグインです。4 つの R0 読み取り専用ツール（`eval_pack_lint`、`eval_grade`、`eval_summary`、`eval_pass_at_k`）を提供し、パックスキーマ検証・正規化 JSON 比較・合格率集計・不偏 `pass@k`（`1 - C(n-c, k) / C(n, k)`）算出を行います。

## クイックスタート

1. DeepSeek Harness プロファイルに `dsh-eval-pack` をインストールします：

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. マウントを確認します：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. 同梱の合成サンプルを実行するか、チャットで直接試します：

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## 主な機能

- **パック構造検証（`eval_pack_lint`）**：`pack.json` の `name`、`version`、非空 `tasks`、およびタスク ID の一意性を検査し構造化エラーコードを返します。
- **正規化 JSON 厳密比較（`eval_grade`）**：オブジェクトキーを再帰的にソートしつつ配列順序を保持し、`expected` と `actual` をバイト単位で厳密比較します。
- **実行サマリー（`eval_summary`）**：`total`、`passed`、`failed`、小数 6 桁の `pass_rate`、および失敗タスク ID 一覧を出力します。
- **厳密不偏 `pass@k`（`eval_pass_at_k`）**：BigInt 二項係数でタスク別・平均 `pass@k` を算出し、不正な入力（`k > samples`、`correct > samples`）を明示エラーにします。

## 動作の仕組み

![dsh-eval-pack パイプライン図](docs/assets/dsh-eval-pack-flow-v5-light.svg)

4 つのツールはいずれも純粋な R0 読み取り専用関数であり、引数として渡された JSON ペイロードをメモリ内で正規化・採点・集計します。ファイル書き込み・ネットワーク通信・LLM 呼び出しは一切行いません。

## コマンド・ツール・UI

| ツール | 種別 | リスク | 説明 |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | モデルツール | R0 読み取り専用 | パックの `name`・`version`・非空 `tasks`・タスク ID 一意性を検証 |
| `eval_grade` | モデルツール | R0 読み取り専用 | 単一ケースの決定論的正規化 JSON 一致採点 |
| `eval_summary` | モデルツール | R0 読み取り専用 | 実行全体の合格数・合格率・失敗タスク ID を集計 |
| `eval_pass_at_k` | モデルツール | R0 読み取り専用 | 不偏 `pass@k` と平均値を算出 |

## 設定

ツール引数のスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。本プラグインはプラグインレベルの設定キーを宣言せず、導入直後から利用できます。

## セキュリティ境界・権限・既知の制限

- **宣言機能**：`tools:register` のみ。ファイル書き込み・ネットワーク通信・LLM 呼び出しはゼロです。
- **適用範囲**：公開または合成の小規模構造化評価パック向け（1 JSON あたり 1 MB 以下推奨）。対象モデルの実行や曖昧判定・LLM-as-judge は行いません。
- **成熟度**：公開／合成フィクスチャで検証済みの alpha ステータスです。

## 互換性

DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node `^24.22.3 || >=26.13.1` · ランタイム依存関係ゼロ

## 拡張と応用

- CI や回帰スクリプトで `node samples/quickstart/run.mjs --json` を実行し、`samples/quickstart/expected/result.json` と差分比較できます。

## FAQ

- **オブジェクトのキー順が違うと不合格になりますか？** いいえ。オブジェクトキーは再帰ソートされますが、配列順序・数値精度・大文字小文字は厳密に比較されます。
- **評価対象モデルを自動で実行しますか？** いいえ。渡された JSON 出力の検証・採点・集計のみを行います。
- **API キーは必要ですか？** 不要です。完全にローカルかつオフラインで動作します。

## エコシステムと相互運用

`dsh-eval-pack` は PerryLink DSH プラグイン群の一部であり、テスト・データ品質プラグインと組み合わせて回帰評価に活用できます。全体一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install
pnpm run check
```

ライセンス：[Apache-2.0](LICENSE)。
