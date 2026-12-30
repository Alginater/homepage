# AGENTS.md

技術・実績を紹介する、3人チームのホームページ。
Astro で静的サイトを生成し、Cloudflare Workers の静的アセット機能で配信する。

AI エージェント向けの指示はこのファイルにまとめる（Claude Code を含む各 AI エージェントがこのファイルを読み込む）。

詳しい手順と背景は **`docs/運用手順書.md`**（以下「手順書」）にある。設定の変更やトラブル対応の前に、該当する章を読むこと。

| 内容 | 手順書の章 |
|---|---|
| 全体の構成・役割分担 | 1章 |
| 各自のPCの準備（Git、noreply アドレス、SSH/HTTPS） | 2章 |
| GitHub Organization の設定 | 3章 |
| プロジェクトの初期化（wrangler.jsonc、CI など） | 4章 |
| Cloudflare の設定（Workers Builds、Access） | 5章 |
| GitHub Rulesets の設定 | 6章 |
| 他のメンバーの参加手順 | 7章 |
| Git の基本、ブランチ・PR の使い方 | 8章・9章 |
| 公開範囲と運用ルール | 10章 |
| トラブルシューティング | 11章 |
| よく使うコマンド | 12章 |

サイトの内容・設計の資料も `docs/` にある（`要件定義.md`、`基本設計.md`、`ページ構成.md`、`ホーム画面.md`、`技術資料.md`、`実績資料.md`、`メンバー.md`、`入れること.md`）。ページや文言を変更する前に、関係する資料を読むこと。

---

## 技術構成

- Astro（静的出力のみ。`@astrojs/cloudflare` アダプターは使わない）
- Cloudflare Workers 静的アセット（Worker のコード＝`main` は持たない）
- 実績は Markdown + Content Collections（`src/content.config.ts`）
- Node.js 22（`.node-version`）、npm

## ディレクトリ

```
src/
  assets/               画像（home/ ホーム用、achievements/ 実績用）
  components/           共通コンポーネント
  content/
    achievements/       実績（1件 = 1ファイル）
    tech/               未使用（.gitkeep のみ。コレクション未定義）
  data/achievements.ts  実績の取得・並び替え
  layouts/              共通レイアウト
  pages/                index.astro, achievements/（一覧・詳細）, tech/, members/, contact/, en/, 404.astro
  consts.ts             サイト名などの定数
  content.config.ts     コンテンツのスキーマ
docs/               手順書・設計資料
.github/workflows/  ci.yml（PR 時のチェックのみ）
.claude/            Claude Code の共有設定（危険な操作の禁止設定）
wrangler.jsonc      Cloudflare Workers の設定（設定の正本）
```

## コマンド

| コマンド | 用途 |
|---|---|
| `npx astro dev --background` | 開発サーバー（http://localhost:4321）。**AI エージェントはこちらを使う** |
| `npm run dev` | 開発サーバー（人が手元で使う場合。Ctrl + C で終了） |
| `npm run build` | `dist/` に静的サイトを生成 |
| `npm run check` | 型チェック・コンテンツのスキーマ検証 |
| `npm run preview` | 本番と同じ環境で確認（http://localhost:8787） |

- バックグラウンドの開発サーバーは `npx astro dev stop`、`npx astro dev status`、`npx astro dev logs` で管理する（実行環境によって `--background` がコマンド終了時に落ちる場合は、常駐プロセスとして `npx astro dev` を起動する）
- 実装を追加・変更したときは、プレビュー用の開発サーバーを起動してブラウザで表示を確認できる状態にする（すでに起動中なら再起動不要）。作業終了時やローカルの片付け時にサーバーを停止する
- 実装を追加・変更したときは、日本語版（`/` 配下）と英語版（`/en/` 配下）の双方の内容・表示を確認する
- 変更後は必ず `npm run check` と `npm run build` が通ることを確認する
- `npm run deploy` は使わない（下記「作業ルール」6）

---

## 開発環境の前提

- OS は Windows。シェルは PowerShell（7 を推奨。5.1 の場合もある）
- **コマンドに `&&` を使わない。** 1行ずつ書く（Windows PowerShell 5.1 が非対応）
- **`echo ... > ファイル` でファイルを作らない。** PowerShell 5.1 では UTF-16 になり、ビルドが失敗する（過去に `.node-version` で発生）。ファイルは編集ツールで作成するか、`Set-Content -Encoding Ascii` を使う
- 文字コードは UTF-8（BOM なし）、改行は LF（`.gitattributes` の `* text=auto eol=lf` と `.vscode/settings.json` で統一済み）
- インストールスクリプトは npm の `allowScripts` で承認制。`esbuild` と `workerd` を承認済み。パッケージを更新してこれらのバージョンが変わったら、`npm approve-scripts <pkg>` → `npm rebuild <pkg>` で再承認し、`package.json` をコミットする

---

## GitHub の設定（変更済み・変更しない）

- Organization: `Alginator`、リポジトリ: `Alginator/homepage`（**Public**）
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
2. **実装を追加・変更したときは、プレビュー用の開発サーバーを起動する。** すでに起動中であればそのままでよい。作業終了時・片付け時にサーバーを停止する
3. **日本語版と英語版の双方を確認する。** 実装の追加・変更時は、日本語版（`/` 配下）と英語版（`/en/` 配下）の双方への影響・反映を確認し、両方の表示を確認する
4. コミットはこまめでよい（Squash マージで1つにまとまる）
5. push 後、PR を作成してレビューを受ける。マージは人が行う
6. **デプロイしない。** `npx wrangler deploy` も `npm run deploy` も実行しない（本番反映は main へのマージのみ）
7. 次の操作は行わない: force push、`git reset --hard`、Rulesets・Cloudflare・GitHub 設定の変更、`wrangler.jsonc` の `previews` や `assets` の削除
8. 秘密情報（API トークン、パスワード）をファイルに書かない・コミットしない。`.env`、`.dev.vars` は読まない

## コンテンツのルール

- 実績は `src/content/achievements/` に Markdown で置く（1件 = 1ファイル）。画像は `src/assets/achievements/` に置く
- フロントマターは `src/content.config.ts` のスキーマに従う
  - `title`, `date`, `summary`, `tags`（文字列の配列）, `sources`（`label` と `url` の組の配列）, `thumbnail`（任意。`image` と `alt`）
- 技術ページの内容は `src/pages/tech/index.astro` に直接書かれている（コレクションは未使用）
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

---

## Astro のドキュメント

Full documentation: https://docs.astro.build

関係する作業の前に参照する:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
