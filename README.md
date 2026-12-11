# Pococha 同額コイン計算機

Pococha のエール（K）条件を、同じコイン額のまま別の人数・ランクへ組み替えたときの最大値を計算するツールです。単一の HTML ファイルで動き、iPhone（縦持ち・タッチ）を最優先に作っています。

- 公開版（GitHub Pages）: https://yoshi2026s.github.io/pococha-coin-calculator/
- 移行元: Claude アーティファクト（v1.9.0 Pro）

## 使い方

公開版の URL を iPhone の Safari で開き、「共有 → ホーム画面に追加」するとアプリのように使えます。通信は不要で、入力内容や設定はその端末のブラウザー（localStorage）にだけ保存されます。

> 保存データは「開いている URL ごと」に別です。アーティファクト版のデータは自動では引き継がれません。
> - シナリオ: アプリ内の「書き出し」→ 公開版で「読み込み」
> - 条件表（必要コイン）の設定: 管理者モードが必要です。公開版で先に管理者パスワードを初回設定してから「設定を読み込む」を使ってください。

## 構成

| パス | 内容 |
| --- | --- |
| `index.html` | アプリ本体（HTML・CSS・JS をすべて内包） |
| `.nojekyll` | GitHub Pages で Jekyll 処理を無効にする |
| `AGENTS.md` | Codex など AI エージェント向けの開発ルール |
| `CLAUDE.md` | Claude Code 向け（AGENTS.md を参照） |
| `package.json` / `.nvmrc` | 開発用コマンド（Node.js 24、依存パッケージなし） |
| `dev-server.mjs` | 確認用の静的サーバー |
| `tests/` | `node --test` で動く静的チェック |
| `.github/` | CI（`test`）・PR テンプレート・Dependabot |

ビルド手順はありません。`index.html` を直接編集し、次のコマンドで確認します。

```sh
npm run serve   # http://localhost:8080/ で確認（HOST=0.0.0.0 で同じ LAN の iPhone から開ける）
npm test        # 保存キー・公式判定・構文などの静的チェック
```

## 開発の流れ

1. `main` から作業ブランチを切る
2. `index.html` を編集し、`npm test` を通したうえでスマホ幅（375×812 など）で表示・操作・保存・再読み込み後の復元を確認
3. Pull Request を作成し、squash マージ
4. `main` へのマージで GitHub Pages が自動更新されます

## 権利

© 2026 Yoshi1012 All Rights Reserved. ソースは閲覧できるよう公開していますが、オープンソースライセンスは付与していません。許可なく転載・転用・複製・再配布・改変・販売することを禁止します。
