# nginx の提案（FAQ と /news を公開ページに戻す）

2026-11-29 時点の案は、`/faq` を `410` にすることでした。2026-12-08 の PR #16 で、よくある質問の静的ページと活動情報の個別URLを戻したため、その `410` は使いません。このファイルは提案です。サーバーには入れていません。

## いま本番だと考える設定

- `deploy/sakura/nginx.conf.example` には `/faq` の `410` はありません。
- 2026-11-29 の案では、次の3行を `location /` より前に置くことになっていました。Boss の確認では、本番はいまこの `410` を返しています。

```nginx
location = /faq      { return 410; }
location = /faq/     { return 410; }
location = /faq.html { return 410; }
```

- `/news` と `/news/` は example では `/#news` へ `301` です。`location ^~ /news/` はファイルが無いとき `@news_gone`（`301 /`）です。

## 置き換え後

差分は `deploy/sakura/nginx-faq-news.patch` です。当てる相手は「example に上の3行の `410` を足したもの」です。example ファイル自体は、リポジトリ上ではすでに置き換え後の内容です。

- `/faq` は `location /` の `try_files $uri.html $uri $uri/ =404` が `faq.html` を出します。`location = /faq` は要りません。
- `/faq.html` を `try_files` に任せると、そのURLのまま `200` になります。canonical は `/faq` なので、`location = /faq.html { return 301 /faq; }` にします。
- `/faq/` は、末尾スラッシュを外す rewrite の対象外にして、`location = /faq/ { return 301 /faq; }` にします。
- `/news` は `news.html` を出します。`/news/` と `/news.html` は `/news` へ `301` です。
- `/news/<id>` は `news/<id>.html` を出します。画像（avif / webp など）は今までどおり7日キャッシュです。
- 存在しない `/news/<x>` は `404` です。以前の `@news_gone` は `301 /` であり `410` ではありません。意図して消した旧URLの一覧も無いので、`410` にはしません。

`location /` の `try_files`、`/privacy.html`、他の `301`、画像キャッシュ、セキュリティヘッダは、この差分以外では変えていません。

適用手順は `docs/nginx-faq-news-apply.md` です。
