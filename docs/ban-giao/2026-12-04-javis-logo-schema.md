# Thêm logo vào schema Store - javis, 04/12/2026

**Nhánh / PR:** javis/logo-schema

## Đã làm
- `public/logo-thuong-hieu.jpg`: ảnh mascot vuông 952x952 chủ shop gửi.
- `site.ts`: thêm `LOGO_THUONG_HIEU`. `khung-trang.tsx`: thêm trường `logo` vào JSON-LD Store.
- Lý do: khung thương hiệu của shop trên Google hiện hình tam giác mặc định của Next thay vì mascot, vì web chưa khai `logo` ở đâu.

## Còn dở / cần chủ shop quyết
- Google đổi hình trong khung thương hiệu có thể mất vài ngày tới vài tuần.

## AI sau cần biết
- Khung thương hiệu trên Google lấy logo từ Merchant Center trước, schema chỉ là nguồn phụ. Đổi logo thì đổi cả hai nơi.
