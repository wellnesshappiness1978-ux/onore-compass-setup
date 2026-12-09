# Step 5：今日の占いの思考・言語解像度アップ

## 現状（確認済み）
- `src/lib/ai/today-fortune.server.ts`（76行）が唯一のプロンプト。`precisionObject(prompt, schema, onPartial, signal)` を設定なしで呼んでおり、モデルは既定の Carbon・推論 medium・非表示思考欄あり。
- 入力は各メンバーの `consultationContext`（今日のバイオリズム・方位を含む）、グループ文脈、月間バイオリズム、避ける色・言葉・料理、目的、`dailyAngle`。`crossAnalysisHints` は未連携。
- プロンプト内に「Symbolism is not a predicted event」「Keep it symbolic」「reference model, never medical measurements」など、本文に漏れうる注記がある。
- キャッシュキーは `src/lib/today-fortune.ts` の `onore-today-ai:v11:`。一方 `src/lib/session-prefetch.ts` は `onore-today-ai:v9:` を見ており、すでに版がずれている。

## 変更内容
1. 入力の構造化（`today-fortune.server.ts` のみ）
   - 各メンバーごとに `crossAnalysisHints` を呼び、`[収束シグナル]` `[表と内面のギャップ]` `[焦点メモ]` を本人の値で添える。グループは持ち主で代用しない。
   - 新しい `[今日の接続]` ブロック：診断対象・目的・関係性・その日の暦／六曜／九星／吉方位／バイオリズム（既存の算出値をそのまま参照）と、強み・ギャップを「攻める／守る」の判断材料として並べる。算出ロジックには触れない。
2. プロンプト刷新
   - 全項目共通：「今日力を入れること」と「今日は無理に決めなくてよいこと」を言い切る。朝の支度・仕事の連絡・買い物・大切な人との会話などの場面を言い切りで描く（「たとえば」「〜のように」・たとえ話は禁止）。
   - 項目別：`decision` は攻める／守るの核。`luckyColor`・`luckyWord`・`shopping`・`maintenance`・`foods.why`・`monthly` は「なぜ今日のあなたのリズムに合うのか」を強み・ギャップ・今日の値から温かく説明。`monthly` は月の前半・中盤・後半を同じ書き方で。
   - 既存の注記（象徴・参考モデル・医療でない等）は「本文に書かない内部制約」へ書き換え、メタ解説の禁止語を明記。医療・効果保証・運命断定の禁止は維持。
   - キー名・型・件数・文字数の目安・レシピの固定ルール（5品の順序、recipeIdの厳守、2人分、3手順）は一字も変えない。
3. 速度とキャッシュ
   - `precisionObject(..., { scratchpad: false })`。モデルは Carbon・medium のまま（既定値）。
   - `onore-today-ai:v11:` → `v12:`。`session-prefetch.ts` の参照も `v12:` にそろえる（今の v9 のずれも同時に解消）。
4. 記録：`src/lib/AGENTS.md` に1行（今日の占いは思考欄なし・ヒント連携の理由）。

## 変えないもの
出力JSON、365日コンパス盤面とカードUI、暦・六曜・九星・方位・バイオリズムの算出、認証・DB・プランと上限、上部の対象／目的バー、7言語、音声。

## テスト計画
- `today-fortune.server.test.ts` 更新：Carbon・medium・`scratchpad:false` で呼ばれること。
- 新規 `today-fortune-prompt.test.ts`：メンバーごとの3ブロックが入る／グループで持ち主の値を使わない／`[今日の接続]` に目的と今日の値が入る／禁止したメタ解説の文言を本文指示として含まない／スキーマのキーが不変。
- キャッシュ：キーが `v12` で始まり、プリフェッチも同じ版を読むこと。
- 全テスト（609件＋新規）とビルド。
- 実測：本物の今日の占いを1〜2回生成し、最初の文字と完了の秒数、禁止表現の有無を報告。画面でカードが崩れず表示されることも確認。
