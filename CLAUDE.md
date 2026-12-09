# CLAUDE.md

技術・実績を紹介する、3人チームのホームページ。
Astro で静的サイトを生成し、Cloudflare Workers の静的アセット機能で配信する。

詳しい手順と背景は **`docs/運用手順書.md`**（以下「手順書」）にある。設定の変更やトラブル対応の前に、該当する章を読むこと。

| 内容 | 手順書の章 |
|---|---|
| 全体の構成・役割分担 | 1章 |
| 各自のPCの準備（Git、noreply アドレス、SSH/HTTPS） | 2章 |
| GitHub Organization の設定 | 3章 |
| プロジェクトの初期化（wrangler.jsonc、CI など） | 4章 |
| Cloudflare の設定（Workers Builds、Access） | 5章 |
| GitHub Rulesets の設定 | 6章 |
| ブランチ・PR の使い方、困ったとき | 8章・9章 |
| 公開範囲と運用ルール | 10章 |
| トラブルシューティング | 11章 |

---

## 技術構成

- Astro（静的出力のみ。`@astrojs/cloudflare` アダプターは使わない）
- Cloudflare Workers 静的アセット（Worker のコード＝`main` は持たない）
- コンテンツは Markdown + Content Collections（`src/content.config.ts`）
- Node.js 22（`.node-version`）、npm

## ディレクトリ

```
src/
  content/
    works/          実績（1件 = 1ファイル）
    tech/           技術スタック
  content.config.ts コンテンツのスキーマ
  pages/            index.astro, works/, tech/, 404.astro
docs/               運用手順書
.github/workflows/  ci.yml（PR 時のチェックのみ）
.claude/            Claude Code の共有設定
wrangler.jsonc      Cloudflare Workers の設定（設定の正本）
```

## コマンド

| コマンド | 用途 |
|---|---|
| `npm run dev` | 開発サーバー（http://localhost:4321） |
| `npm run build` | `dist/` に静的サイトを生成 |
| `npm run check` | 型チェック・コンテンツのスキーマ検証 |
| `npm run preview` | 本番と同じ環境で確認（http://localhost:8787） |

変更後は必ず `npm run check` と `npm run build` が通ることを確認する。

---

## 開発環境の前提

- OS は Windows。シェルは PowerShell（7 を推奨。5.1 の場合もある）
- **コマンドに `&&` を使わない。** 1行ずつ書く（Windows PowerShell 5.1 が非対応）
- **`echo ... > ファイル` でファイルを作らない。** PowerShell 5.1 では UTF-16 になり、ビルドが失敗する（過去に `.node-version` で発生）。ファイルは編集ツールで作成するか、`Set-Content -Encoding Ascii` を使う
- 文字コードは UTF-8（BOM なし）、改行は LF（`.gitattributes` の `* text=auto eol=lf` と `.vscode/settings.json` で統一済み）
- インストールスクリプトは npm の `allowScripts` で承認制。`esbuild` と `workerd` を承認済み。パッケージを更新してこれらのバージョンが変わったら、`npm approve-scripts <pkg>` → `npm rebuild <pkg>` で再承認し、`package.json` をコミットする

---

## GitHub の設定（変更済み・変更しない）

- Organization: `Alginater`、リポジトリ: `Alginater/homepage`（**Public**）
- 二要素認証必須。メンバーは Team `web`（Write 権限）
- コミットの作成者メールは各自の **noreply アドレス**（非公開アドレスを含む push は GH007 で拒否される）

### Rulesets（`protect-main`、対象: main）

- main への直接 push 禁止（PR 必須）。違反すると `GH013` で拒否される
- 承認 1件必須（最後に push した人以外）。新しい push で承認はリセット
- 未解決のレビューコメントがあるとマージ不可
- CI の `build` ジョブ成功が必須。main に追従していないとマージ不可
- force push 禁止、ブランチ削除禁止、線形履歴必須
- マージ方法は **Squash のみ**。マージ後、作業ブランチは自動削除

### CI（`.github/workflows/ci.yml`）

- `pull_request` で `npm ci` → `npm run check` → `npm run build` を実行
- **デプロイはしない**（デプロイは Cloudflare Workers Builds が担当）
- ジョブ名 `build` は Rulesets の必須チェックに指定されているため、変更しない

---

## Cloudflare の設定（変更済み・変更しない）

- Worker 名: `homepage`（`wrangler.jsonc` の `name` と一致させる必要がある）
- workers.dev サブドメイン: メールアドレス由来の初期値から変更済み
- 独自ドメイン: 未設定（設定時は Custom Domain を使う。**workers.dev ルートは無効にしない**。無効にするとプレビュー URL も無効になる）

### Workers Builds（GitHub 連携）

| 項目 | 値 | タイミング |
|---|---|---|
| Build command | `npm run build` | すべての push |
| Deploy command | `npx wrangler deploy` | main への push → 本番更新 |
| Preview command | `npx wrangler preview` | main 以外への push → ブランチごとのプレビュー |

- プレビュービルド: 有効
- `npx wrangler preview` はオープンベータ。`wrangler.jsonc` の `"previews": {}` が必須

### Cloudflare Access

- 保護範囲: **Previews only**（本番は一般公開。**All traffic に変えると本番がログイン必須になる**）
- 認証ポリシー: Cloudflare account（アカウントメンバー3人のみ）

### wrangler.jsonc の必須項目

- `assets.directory: "./dist"` … 配信対象
- `assets.not_found_handling: "404-page"` … `src/pages/404.astro` を返す
- `previews: {}` … プレビュービルドに必須。**削除しない**
- `observability.enabled: true` … ログ記録（静的配信のみの間は記録はほぼない）
- `main` は追加しない（静的配信のみの構成）

---

## 作業ルール

1. **main で作業しない。** 最新の main からブランチを作る
   - `feature/` 内容の追加、`fix/` 修正、`chore/` 設定・雑務
2. コミットはこまめでよい（Squash マージで1つにまとまる）
3. push 後、PR を作成してレビューを受ける。マージは人が行う
4. **デプロイしない。** `npx wrangler deploy` を実行しない（本番反映は main へのマージのみ）
5. 次の操作は行わない: force push、`git reset --hard`、Rulesets・Cloudflare・GitHub 設定の変更、`wrangler.jsonc` の `previews` や `assets` の削除
6. 秘密情報（API トークン、パスワード）をファイルに書かない・コミットしない。`.env`、`.dev.vars` は読まない

## コンテンツのルール

- 実績は `src/content/works/`、技術は `src/content/tech/` に Markdown で置く
- フロントマターは `src/content.config.ts` のスキーマに従う（works: `title`, `date`, `summary`, `tags`, `url`（任意） / tech: `name`, `category`, `level`）
- **実績の内容（数値・顧客名・成果・期間）を推測や補完で書かない。** 不明な点は空欄にして質問する。文章表現の調整は可
- **掲載許可の出ていない実績・顧客情報をリポジトリに入れない。** Public リポジトリのため、ブランチに push した時点で公開され、削除しても履歴に残る（Access が保護するのはプレビューサイトのみ）
- PR やコミットメッセージにも社内向け・未公開の情報を書かない

---

## よくあるエラー（詳細は手順書 11章）

| 症状 | 対処 |
|---|---|
| `GH013: Repository rule violations` | 正常。ブランチを作って PR を出す |
| Cloudflare: `missing a previews block` | `wrangler.jsonc` に `"previews": {}` を戻す |
| Cloudflare: `nodejs@��22` | `.node-version` が UTF-16。`Set-Content -Path .node-version -Value "22" -Encoding Ascii` |
| `allow-scripts ... not yet covered` | `npm approve-scripts <pkg>` → `npm rebuild <pkg>` |
| ビルドでスキーマエラー | Markdown のフロントマターを `content.config.ts` と照合する |
