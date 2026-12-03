// Kiểm tra bài viết trong src/bai-viet/: bộ đọc Markdown, link nội bộ phải trỏ tới
// trang có thật trong out/, không viết cứng SĐT/link liên hệ. Chạy trong `npm run check`.
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lienKetNoiBo, phanTichBai, tatCaBaiViet } from "../src/lib/bai-viet.ts";
import { MAU_LIEN_HE } from "../eslint/luat-shop.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const thuMuc = join(root, "src", "bai-viet");

if (!existsSync(out)) {
  console.error("Chưa có out/. Chạy `npm run build` trước.");
  process.exit(1);
}

/** Link nội bộ có trang thật trong out/ không (giống cách Apache tìm file). */
function coTrang(href) {
  const duong = decodeURIComponent(href.split("#")[0].split("?")[0]);
  return [duong, join(duong, "index.html")].some((p) => statSync(join(out, p), { throwIfNoEntry: false })?.isFile());
}
const linkChet = (bai) => lienKetNoiBo(bai).filter((h) => !coTrang(h));

// Bộ đọc Markdown
const mau = `---
title: "Bài thử"
description: Mô tả đủ dài để qua kiểm tra độ dài của thẻ meta description nhé.
date: 2026-01-02
keyword: chuot gaming cu
---
## Mục **một**

Dòng một
dòng hai có [danh mục](/danh-muc/) và [link ngoài](https://example.com).

- ý a
- ý **b**
1. bước 1
2. bước 2
### Mục con
[món không có](/san-pham/khong-co-mon-nay/)
`;
const bai = phanTichBai("bai-thu", mau);
assert.equal(bai.title, "Bài thử");
assert.equal(bai.date, "2026-01-02");
assert.equal(bai.updated, undefined);
assert.deepEqual(
  bai.khoi.map((k) => k.kieu),
  ["h2", "p", "ul", "ol", "h3", "p"],
);
assert.deepEqual(bai.khoi[0].dong, [
  { kieu: "chu", chu: "Mục " },
  { kieu: "dam", chu: "một" },
]);
assert.deepEqual(bai.khoi[1].dong, [
  { kieu: "chu", chu: "Dòng một dòng hai có " },
  { kieu: "link", chu: "danh mục", href: "/danh-muc/" },
  { kieu: "chu", chu: " và " },
  { kieu: "link", chu: "link ngoài", href: "https://example.com" },
  { kieu: "chu", chu: "." },
]);
assert.equal(bai.khoi[2].muc.length, 2);
assert.equal(bai.khoi[3].muc.length, 2);
assert.deepEqual(lienKetNoiBo(bai), ["/danh-muc/", "/san-pham/khong-co-mon-nay/"]);
assert.deepEqual(linkChet(bai), ["/san-pham/khong-co-mon-nay/"]);

assert.throws(() => phanTichBai("bai-thu", mau.replace("## Mục", "# Mục")), /##/);
assert.throws(() => phanTichBai("bai-thu", mau.replace("(/danh-muc/)", "(danh-muc/)")), /link/);
assert.throws(() => phanTichBai("bai-thu", mau.replace("date: 2026-01-02", "date: 2/1/2026")), /date/);
assert.throws(() => phanTichBai("Bai Thu", mau), /tên file/);
assert.throws(() => phanTichBai("bai-thu", "không có frontmatter"), /frontmatter/);

// Bài thật
const dsBai = tatCaBaiViet(thuMuc);
const loi = [];
for (const b of dsBai) {
  for (const h of linkChet(b)) loi.push(`src/bai-viet/${b.slug}.md: link chết ${h}`);
  const tho = readFileSync(join(thuMuc, `${b.slug}.md`), "utf8");
  if (MAU_LIEN_HE.some((re) => re.test(tho))) {
    loi.push(`src/bai-viet/${b.slug}.md: có SĐT/link liên hệ viết cứng, dẫn khách tới /lien-he/ thay vào`);
  }
}

if (loi.length) {
  console.error(`✗ ${loi.length} lỗi bài viết:`);
  for (const l of loi) console.error(`  ${l}`);
  process.exit(1);
}
console.log(`✓ Bộ đọc bài viết đúng, ${dsBai.length} bài không có link chết.`);
