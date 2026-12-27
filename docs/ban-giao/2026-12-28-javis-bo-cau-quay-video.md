# Bỏ câu hứa quay video trước khi gửi, javis, 28/12/2026

**Nhánh / PR:** javis/bo-cau-quay-video

## Đã làm
- Chủ shop chỉ quay video đóng hàng cho đơn Shopee, nên web không hứa quay video trước khi gửi nữa.
- Đổi thành "nhắn để xem ảnh thật đúng món trước khi chốt" ở 9 chỗ: `chinh-sach/page.tsx`, `llms.txt/route.ts`, `san-pham/[slug]/page.tsx`, `products.ts`, `tu-van-danh-muc.ts` (5 danh mục). Sửa cả `.agents/product-marketing.md`.
- Chủ shop đã duyệt câu chữ ngày 28/12/2026.

## Còn dở / cần chủ shop quyết
- Không có.

## AI sau cần biết
- Nút "Ở xa? Nhắn xin video món này" giữ nguyên theo ý chủ shop: khách nhắn xin thì shop quay riêng. Đừng viết lại thành món nào cũng có video.
