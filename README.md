# Rie-Utopia — 詩のポートフォリオ

[rie-utopia.com](https://rie-utopia.com) のサイト。[Astro](https://astro.build/) で静的生成し、**GitHub Pages** で公開します。詩・日記は `src/content/` の Markdown ファイルで管理し、スマホからは編集画面（`/admin`）で書けます。

リポジトリ: https://github.com/kitajima555r/rieUtopia

## ローカルで動かす

```bash
npm install
npm run dev            # http://localhost:4321
```

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー |
| `npm run build` | `dist/` に本番ビルド |
| `npm run preview` | ビルド結果の確認 |
| `npm run check` | 型チェック |

## 構成

```
src/
├── content/
│   ├── poems/{id}.md      ★ 詩（1ファイル = 1編。URL は /posts/{id}.html）
│   └── diary/{id}.md      ★ 日記
├── content.config.ts      詩・日記の項目定義（title / date / image / draft）
├── pages/
│   ├── index.astro        トップ（空の写真・「ここまでよくがんばったね。」・今日の一編・新しい詩・日記）
│   ├── poems.astro        詩（全画面で1編ずつ読む＋目次・ランダム）
│   ├── diary.astro        日記の一覧（年ごと）
│   ├── profile.astro      プロフィール（note の最新記事つき）
│   ├── posts/[id].astro   詩・日記の個別ページ
│   ├── feed.xml.ts        RSS
│   └── sitemap.xml.ts     sitemap
├── layouts/Base.astro     head（GA4・OGP・favicon）・ナビ・フッター
├── lib/posts.ts           詩・日記の読み込み、写真のない作品への空の写真の割り当て
├── lib/note.ts            note の最新記事（RSS）
├── data/site.ts           ★ キャッチコピー・About・トップの写真・SNSリンクなどの文言
└── styles/global.css      デザイン
public/
├── admin/                 編集画面（Sveltia CMS）
├── images/uploads/        編集画面からアップロードした写真
└── images/                ロゴ・favicon・OGP・写真
```

## 詩・日記の書き方

### スマホ・パソコンの編集画面から（おすすめ）

1. `https://rie-utopia.com/admin/` を開く
2. 初回だけ「トークンでサインイン（Sign In with Token）」でログインします
   - GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token
   - Repository access: **Only select repositories** → `rieUtopia`
   - Permissions → Repository permissions → **Contents: Read and write**
   - できた `github_pat_...` を編集画面に貼り付け（そのブラウザに保存されます。ほかの場所には貼らないでください）
3. 「詩」または「日記」→ 新規作成 → タイトル・日付・本文を入れて保存
   - 本文は **1行 = 詩の1行、空行 = 連の区切り**
   - 写真は任意。入れないときは空の写真が自動で入ります。大きな写真は自動で縮小されます
   - 「下書き」をオンにするとサイトには出ません
4. 保存の1〜2分後にサイトへ反映されます

### ファイルを直接書く場合

`src/content/poems/` か `src/content/diary/` に `.md` を作って `main` に push します。

```markdown
---
title: "こぼれ落ちた、花びら"
date: 2026-11-08
image: "/images/uploads/sky.webp"   # 省略可
---
頭の中で あふれた
たくさんの花びら

こぼれおちる
```

## その他の更新

- キャッチコピー・Aboutの文章・トップの写真・SNSのリンクは `src/data/site.ts` を編集して `main` に push（自動デプロイ）。
- デザイン変更は `src/styles/global.css` の変数（色・角丸・余白）から。

## デプロイ

[DEPLOY.md](DEPLOY.md) を参照してください。

## スクリプト

- `python3 scripts/optimize_images.py` — `public/images` の写真をリサイズ・再圧縮
- `python3 scripts/make_favicon.py` — 旧ロゴ用（新ロゴの favicon・OGP は `public/images/` に生成済み）
