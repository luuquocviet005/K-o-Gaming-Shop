# Ảnh con lỗi đè ảnh con đẹp cùng màu - javis, 30/11/2026

**Nhánh / PR:** javis/khop-thu-muc-mau

## Đã làm
- Hex80 "Vàng" hiện ảnh của con lỗi led. Khi phân loại "Vàng lỗi led" bị gỡ, thư mục
  "Vàng (lỗi led)" khớp lỏng vào "Vàng" rồi ghi đè ảnh đúng.
- Chuyển phép ghép thư mục màu thành `ghepThuMucMau` trong `scripts/lib/khop-ten.mjs`,
  siết luật và thêm kiểm tra vào `scripts/kiem-tra-khop-ten.mjs`.
- Sửa lời báo: con đã bán thì kéo thư mục vào `_Đã bán`, đừng đổi tên.
- So cách ghép cũ và mới trên 39 thư mục màu: chỉ đổi "Vàng (lỗi led)" của Hex80 và "M" của
  WL Mouse Beast G, cả hai thành không khớp.

## Còn dở / cần chủ shop quyết
- Các thư mục màu đã bán vẫn nằm trong thư mục món còn bán; chủ shop tự kéo vào `_Đã bán`.

## AI sau cần biết
- Vân tay của món tính cả phân loại đã khớp, nên Hex80 và Beast G tự nạp lại, không cần xoá cache.
- Luật khớp tên FILE ảnh không đổi.
