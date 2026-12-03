# Mục Bài viết (blog) cho SEO - javis, 03/12/2026

**Nhánh / PR:** javis/bai-viet

## Đã làm
- Bài viết là file `src/bai-viet/<slug>.md` (frontmatter + Markdown rút gọn), đọc bằng
  `src/lib/bai-viet.ts`, dựng thành React ở `src/components/noi-dung-bai.tsx`.
- Trang `/bai-viet/` và `/bai-viet/<slug>/` (metadata, canonical, openGraph, breadcrumb,
  JSON-LD Article, Bài liên quan). Sitemap và link chân trang chỉ có khi có bài.
- `scripts/kiem-tra-bai-viet.mjs` trong `npm run check`: tự kiểm bộ đọc, link nội bộ chết,
  SĐT/link liên hệ viết cứng.
- Đã thử với 2 bài tạm (không commit): build, check, sitemap, link chân trang, JSON-LD đều đúng;
  link chết và SĐT trong bài làm check đỏ.

## Còn dở / cần chủ shop quyết
- Chưa có bài nào. Bài đầu tiên đi PR riêng cho chủ shop duyệt.

## AI sau cần biết
- Cách viết bài và luật link: `docs/kien-thuc/bai-viet.md`.
