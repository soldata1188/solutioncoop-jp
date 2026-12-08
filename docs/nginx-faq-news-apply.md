# Áp nginx cho /faq và /news (chỉ bản nháp)

Chưa chạy trên máy chủ. Không có quyền vào server. Làm tay sau khi build của PR #16 đã nằm trong bản release.

Thứ tự bắt buộc: **deploy bản build của PR #16 trước, rồi mới sửa nginx.** Nếu sửa nginx trước, `/faq` và `/news` sẽ 404 vì chưa có `faq.html` và `news.html`.

Patch `deploy/sakura/nginx-faq-news.patch` giả định file nginx đang chạy giống `deploy/sakura/nginx.conf.example` **cộng thêm** 3 dòng `return 410` của `/faq` trong `docs/nginx-seo-proposal.md`. File example trong repo đã là bản sau khi sửa. Đừng áp patch lên chính file example đó.

## a) Tìm file và backup

Đường dẫn file nginx trên máy chủ **không có trong repo**. Đừng đoán. Xác nhận trước:

```bash
sudo nginx -T | grep -n -E 'faq|location = /news|news_gone'
```

Dòng `# configuration file /etc/nginx/...` ngay phía trên đoạn khớp là file cần sửa. Gọi đường dẫn đó là `$CONF`.

```bash
TS=$(date +%Y%m%d-%H%M%S)
sudo cp "$CONF" "/root/nginx-$TS.bak"
sudo ls -l "/root/nginx-$TS.bak"
```

## b) So với bản được cho là đang chạy

Nếu `nginx -T` không có đúng 3 dòng sau, **dừng**. Đừng áp patch.

```nginx
location = /faq      { return 410; }
location = /faq/     { return 410; }
location = /faq.html { return 410; }
```

Cũng phải còn `location = /news { return 301 /#news; }`, `location ^~ /news/` và `location @news_gone`. Khác thì dừng và giữ file `.bak`.

## c) Áp patch

Patch ghi đường dẫn `deploy/sakura/nginx.conf.example`. Trên server, file thật không mang tên đó. Đặt bản copy đúng cấu trúc rồi mới ghi đè.

```bash
WORKDIR=$(mktemp -d)
mkdir -p "$WORKDIR/deploy/sakura"
sudo cp "$CONF" "$WORKDIR/deploy/sakura/nginx.conf.example"
sudo chown "$USER" "$WORKDIR/deploy/sakura/nginx.conf.example"
patch --dry-run -p1 -d "$WORKDIR" < /đường/dẫn/nginx-faq-news.patch
```

Nếu dry-run báo fuzz hoặc reject, dừng. Không ghi đè `$CONF`.

```bash
patch -p1 -d "$WORKDIR" < /đường/dẫn/nginx-faq-news.patch
sudo cp "$WORKDIR/deploy/sakura/nginx.conf.example" "$CONF"
```

## d) Kiểm tra cú pháp

```bash
sudo nginx -t
```

Lỗi thì không reload. Trả file `.bak` (mục g).

## e) Reload

```bash
sudo systemctl reload nginx
```

## f) Kiểm tra

Đổi `activity-history` nếu id đó không có trong bản release.

```bash
curl -sI https://solutioncoop-jp.com/faq
curl -sI https://solutioncoop-jp.com/faq/
curl -sI https://solutioncoop-jp.com/faq.html
curl -sI https://solutioncoop-jp.com/news
curl -sI https://solutioncoop-jp.com/news/activity-history
curl -sI https://solutioncoop-jp.com/news/
curl -sI https://solutioncoop-jp.com/news/khong-ton-tai
curl -sI https://solutioncoop-jp.com/
curl -sI https://solutioncoop-jp.com/privacy
```

Kỳ vọng:

| URL | Kết quả |
|---|---|
| `/faq` | 200 |
| `/faq/` | 301 → `/faq` |
| `/faq.html` | 301 → `/faq` |
| `/news` | 200 |
| `/news/activity-history` | 200 |
| `/news/` | 301 → `/news` |
| `/news/khong-ton-tai` | 404 |
| `/` | 200 |
| `/privacy` | 200 |

`/faq.html` phải 301, không được 200. `try_files $uri.html` của `location /` đã phục vụ `/faq` từ `faq.html`. Nếu không có `location = /faq.html`, nginx trả 200 ngay tại `/faq.html` và trùng canonical.

`/news/<không có file>` là **404**, không phải 410. Trước đây `@news_gone` là `301 /`, không phải 410. Không có danh sách URL cũ đã cố ý gỡ, nên không dùng 410.

## g) Rollback

```bash
sudo cp "/root/nginx-$TS.bak" "$CONF"
sudo nginx -t && sudo systemctl reload nginx
```

## Rủi ro

- Google đã thấy `/faq` là 410. Trang 200 mới có thể chậm được lập chỉ mục lại.
- URL cũ dưới `/news/` trước đây 301 về trang chủ. Sau bản này, đường không có file thành 404. Liên kết cũ và kết quả tìm kiếm có thể đổi từ trang chủ sang 404.
- File nginx thật có thể khác example và khác 3 dòng 410. Áp khi khác sẽ làm hỏng location khác (`/privacy`, cache ảnh, header). Bước (b) là để chặn việc đó.
