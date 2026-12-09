# Step 6：相性・ファミリー6機能・チームAIの思考・言語解像度アップ

## 目的
3機能すべてで、全員分の個別クロス解析（収束シグナル・表と内面のギャップ）をAIへ渡し、言い切りの具体場面・優劣のない描写・実践的な一言で書かせる。出力の形・画面・算出ロジックは変えない。

## 対象ファイル
| ファイル | 変更内容 |
|---|---|
| src/lib/ai/deep-compatibility.server.ts | 二人それぞれの crossAnalysisHints、関係性・悩みの接続ブロック、プロンプト刷新、scratchpad:false |
| src/lib/family-reading.server.ts | メンバーごとの crossAnalysisHints、共通点・対照点ブロック、プロンプト刷新、scratchpad:false |
| src/lib/family-reading.ts | familyFingerprint の版 family-v3-precision → family-v4-precision |
| src/lib/ai/team-ai.functions.ts | 候補者評価・編成・1on1の3呼び出しに各メンバーの crossAnalysisHints、RULES の注記を内部制約化、scratchpad:false |
| 新規 src/lib/ai/multi-person-context.ts | 複数人共通の文脈組み立て（下記） |
| src/lib/AGENTS.md | 1行追記 |

算出ロジック（core-layers の計算、相性スコア、family-analysis、family-planning、方位・バイオリズム）は呼び出すだけで変更しない。スキーマ（deepReportSchema、familyReadingSchema/WireSchema、チームAIの各出力）は不変。

## 複数人文脈の構造（multi-person-context.ts）
```text
[人物ブロック] × 人数
  呼び名 / 関係性（登録値のみ） / 役割
  収束シグナル（本人の算出値のみ、欠けた占術は飛ばす）
  表と内面のギャップ（最大2点）
[組み合わせの接続]
  共通点：二人以上で重なる収束語
  対照点：一方の強みと他方のギャップが向き合う組
  関係性・相談・目的・対象日
```
- 各人物のヒントは本人の生年月日から computeCoreLayers → crossAnalysisHints で個別生成。持ち主の値で他メンバーを埋めない（テストで固定）。
- 共通点・対照点は収束語の集合比較だけで決定論的に出す（新しい占術計算はしない）。

## プロンプト刷新
- 共通：supportiveWritingVoice を土台に、メタ解説・「たとえば」「〜のように」・たとえ話を禁止。既存の「symbolic / reference values / not verified」系の注記は「内部制約：本文に書かない」へ移す。断定的な運命・医療・投資・採否判定の禁止は維持。
- 相性：既存の4項目と文字数（各350〜600字相当、第1項目の焦点ルール）を維持。噛み合う場面、すれ違いが起きる瞬間と悪気ではない理由、相手が安心する具体的な一言を言い切り描写で。恋愛でない関係は恋愛を前提にしない既存ルールを維持。
- ファミリー：6項目と文字数（各450〜700字相当・3段落）を維持。役割・気質の違いを優劣なく描き、食卓・予定決め・声かけの場面と、family-planning が出した日・方位の活かし方に落とす。ファミリー／メンバー／グループの用語ルールを維持。
- チームAI：日本語ロケールへの英語混入ゼロを維持（既存の言語指示を残し、英語の注記を本文に出させない）。強みとギャップの補完関係、1on1でリーダーが最初にかける問いかけを具体的な一文で。候補者評価は採否基準にしない既存ルールを維持。

## モデル・キャッシュ
- 3機能とも Carbon・推論 medium（共通の既定値）、precisionObject(..., { scratchpad:false })。
- ファミリー：指紋の版を1つ上げ、新しい文章で生成し直す（古い行は残るが参照されなくなる。DB変更なし）。
- 相性：保存済み結果（saved-compatibility）に版の仕組みはなく、新規生成時にのみ新しい文章になる。版キーは追加しない。
- チームAI：キャッシュなし。

## テスト計画
新規 src/lib/ai/multi-person-context.test.ts と既存テストの更新：
1. 各人物のヒントが本人の算出値から出る／欠けた占術を飛ばす／持ち主の値を他人に使わない
2. 共通点・対照点が決定論的に出る
3. 3機能のプロンプトに人物ブロック・接続ブロックが入り、禁止語と免責注記が本文指示に含まれない
4. 3機能とも scratchpad:false で呼ぶ
5. ファミリー指紋が family-v4-precision
6. スキーマ不変（既存の相性文字数テスト・日本語ロケールテストを含め全611件＋新規が合格）

## 実測
相性・ファミリー・チーム1on1を本番と同じ指示で各1回実行し、最初の文字・完了時間と禁止表現（たとえば／のように／象徴で／参考値／として描かれ／感じ方は）の有無を報告。
