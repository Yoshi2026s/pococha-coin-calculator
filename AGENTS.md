# AGENTS.md — 開発ルール（Codex / Claude 共通）

このリポジトリは Pococha 同額コイン計算機の単一 HTML アプリです。Codex・Claude など複数の AI エージェントと人が共同で開発します。

Codex と Claude Code は、この `AGENTS.md` を共通ルールの正本として使う。共通ルールを変えるときはここを更新し、`CLAUDE.md` は1行目の `@AGENTS.md` と Claude Code 固有の補足に使う。このリポジトリの手順を個人設定より優先する。

## 基本
- 回答・コミットメッセージ・PR 説明は日本語。
- アプリ本体は `index.html` の 1 ファイル。外部 CDN・ビルドツール・依存パッケージは追加しない（オフラインで動くことが要件）。
- 開発用の道具（`package.json`・`dev-server.mjs`・`tests/`）は Node.js 24（`.nvmrc`）の標準機能だけで動かす。依存パッケージは入れない。
- 変更は依頼の範囲に限定する。無関係な整形・リファクタリングをしない。
- 秘密情報（API キー・パスワード・トークン）をコミットしない。管理者パスワードはブラウザー内で PBKDF2 ハッシュ化して保存する設計のまま維持する。

## 壊してはいけないもの
- localStorage の保存キー名とデータ形式。変える場合は旧キーからの移行処理を入れる。
  - `pococha-rights-v13:` + パス名（管理者設定。**公開パスが変わると管理者設定は引き継がれない**）
  - `pococha-login-guard-v1` / `pococha-coin-calculator-v1` / `pococha-v15-scenarios` / `pococha-v15-display`
  - `pococha-iphone-preferences-v16` / `pococha-iphone-compact` / `pococha-terms-agreed-v1`
- 公式ホスト判定（`PWA_HOSTS` と `<meta name="pococha-edition" content="pwa">`）。消すと公開版に「非公式コピー」警告が出る。
- 著作権表示・出典表示（`© 2026 Yoshi1012`、コピー時の出典付与、画像の透かし）。
- 公開 URL（`https://yoshi2026s.github.io/pococha-coin-calculator/`）とファイル名 `index.html`。
- `window.claude` が無い環境（GitHub Pages）でも動くフォールバック。

## 画面・操作（iPhone 最優先）
- 縦持ち・タッチで確認する。押せる部品は 44〜48px 以上。
- 小画面（320〜375px 幅）、横持ち、低い画面、キーボード表示、安全領域（ノッチ）で崩れないこと。
- 入力欄は font-size 16px 以上（iOS の自動ズーム防止）。
- 長押しなどの状態は、指を離す・キャンセル・フォーカス喪失・画面切替で解除する。

## 確認手順（PR 前に必須）
0. `npm test` が通ること（保存キー・公式ホスト判定・著作権表示・外部読み込みなし・スクリプトの構文・版表記の一致を静的に確認。CI の `test` でも PR ごとに実行される）。
1. `npm run serve` で http://localhost:8080/ を開き、コンソールにエラーが無いこと。
2. スマホ幅（375×812）と小画面（320×568）で、計算・タブ切替・保存・再読み込み後の復元を確認。
3. 計算結果が変更前と一致すること（計算ロジックを触った場合は代表的な入力で前後比較）。
4. Chromium のみで確認した場合は「Safari 固有の差は未確認」と PR に書く。

## バージョンを上げるとき
画面フッターの表記（`v1.9.0 Pro`）、バックアップの `appVersion`、計算エンジンのバージョン、更新内容の説明を揃えて更新する。

## ブランチと PR
- `main` に直接 push しない。最新の `main` から1タスクにつき1ブランチを作る。Codex は `codex/…`、Claude Code は `claude/…` を使う。並行作業では担当ごとにブランチ（必要なら git worktree）を分け、相手のブランチと未コミットの変更を保つ。
- 別の PR が先に入ったら、最新の `main` を作業ブランチに merge して再検証する。リベースと強制プッシュは行わない。
- 実装していない側がレビューする。「不具合」「ルール違反」「好み」を区別し、該当行と再現手順などの根拠を添える。好みだけで差し戻さない。2往復で決まらなければユーザーに判断を求める。
- PR の CI（`test`）が成功してから squash マージする。
- PR には「変更点／確認したこと／未確認のこと」を書く（`.github/pull_request_template.md`）。
- `main` へのマージで GitHub Pages が更新される。公開後、公開版が検証済みの内容と一致するか確認する。
