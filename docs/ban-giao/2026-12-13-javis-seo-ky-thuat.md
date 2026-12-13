# SEO kỹ thuật: breadcrumb schema, link ngược về bài viết - javis, 13/12/2026

**Nhánh / PR:** javis/seo-ky-thuat-20261213

## Đã làm
- `components/breadcrumbs.tsx`: tự sinh JSON-LD BreadcrumbList từ các mục đang hiện. Trước chỉ trang món còn hàng có schema này; giờ thêm danh mục, hãng, bài viết, chính sách, liên hệ, món đã bán. Bỏ bản khai tay ở trang món.
- Trang món: mục cuối thanh đường dẫn có tên hãng (giữ đúng tên trong schema cũ).
- Trang món đã bán: tiêu đề "<hãng> <tên> (đã bán)". AE61 Pro đã bán có 327 hiển thị/28 ngày, truy vấn chính là "everglide ae61".
- `components/bai-viet-nhac-toi.tsx`: danh mục, hãng, món hiện "Bài viết liên quan" khi có bài link tới. Search Console cho thấy "bàn phím cơ đà nẵng" đang rơi vào /hang/fgg/, /hang/logitech/, /hang/atk/ ở hạng 17-44, còn bài trụ mới chỉ "Đã phát hiện, chưa lập chỉ mục".
- Mô tả trang hãng: bỏ lặp "tại Đà Nẵng tại Kẹo Gaming Gear".

## Còn dở / cần chủ shop quyết
- Nhiều trang món "Đã phát hiện, chưa lập chỉ mục" (wooting-80he, rog-azoth, logitech-g733, atk-a9-mini-ultimate...). Không sửa được bằng code; bấm "Yêu cầu lập chỉ mục" trong Search Console cho bài viết và món giá cao.
- www chuyển về bản không có "/" cuối rồi mới thêm "/" (2 lần chuyển). Google vẫn theo được, chưa sửa.

## AI sau cần biết
- Muốn trang danh mục/hãng trỏ về bài nào thì cho bài đó link tới trang danh mục/hãng.
