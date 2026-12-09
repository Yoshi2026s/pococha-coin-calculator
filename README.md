# Pococha 同額コイン計算機

Pococha のエール（K）条件を、同じコイン額のまま別の人数・ランクへ組み替えたときの最大値を計算するツールです。単一の HTML ファイルで動き、iPhone（縦持ち・タッチ）を最優先に作っています。

- 公開版（GitHub Pages）: https://yoshi2026s.github.io/pococha-coin-calculator/
- 移行元: Claude アーティファクト（v1.9.0 Pro）

## 使い方

公開版の URL を iPhone の Safari で開き、「共有 → ホーム画面に追加」するとアプリのように使えます。通信は不要で、入力内容や設定はその端末のブラウザー（localStorage）にだけ保存されます。

> 保存データは「開いている URL ごと」に別です。アーティファクト版で保存した条件表やシナリオは、アプリ内のバックアップ（書き出し）→ 公開版で読み込み、で移してください。

## 構成

| パス | 内容 |
| --- | --- |
| `index.html` | アプリ本体（HTML・CSS・JS をすべて内包） |
| `.nojekyll` | GitHub Pages で Jekyll 処理を無効にする |
| `AGENTS.md` | Codex など AI エージェント向けの開発ルール |
| `CLAUDE.md` | Claude Code 向け（AGENTS.md を参照） |

ビルド手順はありません。`index.html` を直接編集し、ブラウザーで開いて確認します。

## 開発の流れ

1. `main` から作業ブランチを切る
2. `index.html` を編集し、スマホ幅（375×812 など）で表示・操作・保存・再読み込み後の復元を確認
3. Pull Request を作成し、squash マージ
4. `main` へのマージで GitHub Pages が自動更新されます

## 権利

© 2026 Yoshi1012 All Rights Reserved. ソースは閲覧できるよう公開していますが、オープンソースライセンスは付与していません。許可なく転載・転用・複製・再配布・改変・販売することを禁止します。
