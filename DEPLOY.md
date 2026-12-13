# デプロイ手順 — GitHub Pages

`main` に push すると GitHub Actions（`.github/workflows/deploy.yml`）が `npm run build` を実行し、`dist/` を `gh-pages` ブランチへ公開します。編集画面（`/admin`）で詩や日記を保存すると、それ自体が `main` へのコミットになるので、**1〜2分後に自動でサイトへ反映**されます。

note の最新記事を取り込み直すため、1日1回（朝6時）も自動でビルドします。

## 初回設定

1. GitHub の Settings → Pages で Source を **Deploy from a branch**、Branch を **gh-pages / (root)** に設定
2. 独自ドメイン: Settings → Pages → Custom domain に `rie-utopia.com`、**Enforce HTTPS** を ON
3. microCMS 時代の Secrets（`MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY`）はもう使いません。削除して大丈夫です。

## すぐ反映したいとき

Actions タブ → 「Deploy to GitHub Pages」 → **Run workflow**。
