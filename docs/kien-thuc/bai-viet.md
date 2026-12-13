# Bài viết (`/bai-viet/`)

Mỗi bài là MỘT file `src/bai-viet/<slug>.md`. Tên file là đường dẫn:
`src/bai-viet/kiem-chuot-cu.md` -> `/bai-viet/kiem-chuot-cu/`. Slug chỉ gồm
`a-z`, `0-9`, `-`. Thêm bài = thêm file qua PR, không sửa code.

## Mẫu file

```markdown
---
title: Cách kiểm chuột gaming cũ trước khi mua
description: Câu mô tả cho Google, 50-160 ký tự.
date: 2026-12-01
updated: 2026-12-10
keyword: kiểm tra chuột cũ
---
## Tiêu đề mục

Đoạn văn có **chữ đậm** và [link món](/san-pham/<slug>/).

- gạch đầu dòng
1. danh sách đánh số
```

- `title` ≤ 52 ký tự (layout nối thêm " | Kẹo Gaming Gear", audit đòi ≤ 70).
  Thành `<h1>` của trang, nên thân bài KHÔNG dùng `#`, chỉ `##` và `###`.
- `description` 50-160 ký tự, mỗi bài một câu riêng (audit báo trùng).
- `date`, `updated` (không bắt buộc) dạng `YYYY-MM-DD`. Danh sách xếp theo `date`
  mới nhất trước.
- `keyword`: cụm tìm kiếm chính lấy từ Search Console. Chưa hiện ra trang, chỉ
  để AI sau biết bài nhắm cụm nào.

## Markdown được dùng
Chỉ: `##`, `###`, đoạn văn (dòng liền nhau gộp một đoạn, dòng trống ngắt đoạn),
`- ` gạch đầu dòng, `1. ` đánh số, `**đậm**`, `[chữ](/duong-dan/)`,
`[chữ](https://...)`. Không có ảnh, bảng, nghiêng, HTML. Cú pháp khác hiện
nguyên văn ra trang.

## Link
- Món: `/san-pham/<slug>/`, danh mục: `/danh-muc/<slug>/`, hãng: `/hang/<slug>/`,
  bài khác: `/bai-viet/<slug>/`. Lấy slug thật trong `src/data/*.json` hoặc
  trên web.
- Link nội bộ phải bắt đầu bằng `/`. Link không bắt đầu bằng `/` hay `https://`
  thì build hỏng.
- KHÔNG viết SĐT, link Zalo/Messenger/Facebook/TikTok, email trong bài: dẫn khách
  tới `/lien-he/`.

## Kiểm tra
`scripts/kiem-tra-bai-viet.mjs` (chạy trong `npm run check`, sau `build`):
- tự kiểm bộ đọc Markdown bằng một bài mẫu viết trong script;
- mọi link nội bộ của mọi bài phải có trang thật trong `out/`. Món đã bán vẫn
  có trang nên link không chết khi bán hết;
- chặn SĐT/link liên hệ (dùng chung mẫu `MAU_LIEN_HE` với luật lint).
Frontmatter sai, `#`, link sai dạng thì `src/lib/bai-viet.ts` ném lỗi ngay lúc build.

## Cách chạy
- `src/lib/bai-viet.ts`: đọc file, phân tích ra khối (không sinh HTML thô).
  Không import `@/` hay Next trong file này: script kiểm tra nạp thẳng bằng Node.
- `src/components/noi-dung-bai.tsx` dựng khối thành phần tử React.
- Trang: `src/app/bai-viet/page.tsx` (danh sách) và `[slug]/page.tsx` (metadata,
  canonical, openGraph, breadcrumb (JSON-LD do component `Breadcrumbs` sinh), JSON-LD `Article`, "Bài liên quan" = 3 bài
  mới nhất khác).
- Chưa có bài nào: danh sách `noindex`, không vào sitemap, chân trang không có
  link "Bài viết". `output: "export"` không cho `generateStaticParams` rỗng nên
  sinh trang giữ chỗ `/bai-viet/chua-co-bai/` (`noindex`, không ai link tới);
  có bài đầu tiên là trang đó tự mất.
- Có bài: danh sách và từng bài vào `sitemap.xml`, chân trang mục "Hỗ trợ" có
  link "Bài viết". Bài link tới danh mục/hãng/món nào thì trang đó tự hiện
  link ngược về bài (`components/bai-viet-nhac-toi.tsx`), nên mỗi bài nên có
  link tới danh mục và hãng đúng chủ đề. Header là component client nên không có link ở đó.

## Còn dở
- Bài liên quan chưa chọn theo chủ đề, chỉ lấy bài mới nhất.
- Ảnh chia sẻ dùng ảnh chung của shop.
