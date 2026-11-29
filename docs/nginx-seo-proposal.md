# nginx の提案（未適用）

2026-11-29 に本番 `https://solutioncoop-jp.com` を GET/HEAD だけで確認した内容です。このファイルは提案です。サーバーには入れていません。

## 本番で見えたこと

- `/faq` と `/faq/` は `301` で `https://solutioncoop-jp.com/` に飛び、よくある質問は出ません。
- `/faq.html` は `200` で、よくある質問の本文と canonical `https://solutioncoop-jp.com/faq` があります。公開URLの `/faq` とは別物です。
- 存在しないパス（例: `/this-should-404-xyz`）は `404` で、`404.html`（`noindex`、見出し「お探しのページが見つかりませんでした」）です。ソフト404ではありません。
- リポジトリの `deploy/sakura/nginx.conf.example` には `/faq` の `301` がありません。本番の振り分けは、この例と違います。

よくある質問の本文は、トップページの節にも別URLにも移していません。`/faq` をトップへ `301` したままにすると、Google は古いサイトリンクを残しやすいです。移す先が無いので、`410` にします。

## 置き換え案

`/faq` をトップへ戻す `return 301` がある場合は、その行を消してから、次を `server` に入れます。`location /` より前に置きます。

```nginx
# よくある質問のURLは公開ページが無い。トップへの 301 は使わない。
location = /faq      { return 410; }
location = /faq/     { return 410; }
location = /faq.html { return 410; }
```

未知のパスは、今どおり本当の `404` にします。`200` のトップや `index.html` へは戻しません。

```nginx
error_page 404 /404.html;
location = /404.html {
    internal;
    add_header Cache-Control "no-cache" always;
}
location / {
    try_files $uri.html $uri $uri/ =404;
}
```

`410` の本文を `404.html` と同じにする場合だけ、次を足します。ステータスは `410` のままです。

```nginx
error_page 410 /404.html;
```

適用後の確認例（サーバー上では実行していません）:

```bash
curl -sI https://solutioncoop-jp.com/faq
curl -sI https://solutioncoop-jp.com/faq.html
curl -sI https://solutioncoop-jp.com/this-should-404-xyz
```

期待は `/faq` と `/faq.html` が `410`、未知のパスが `404` です。
