/**
 * Bài viết: mỗi bài là một file `src/bai-viet/<slug>.md` (frontmatter + Markdown
 * rút gọn). Cách viết bài ở docs/kien-thuc/bai-viet.md.
 *
 * File này không import gì của Next hay `@/` để `scripts/kiem-tra-bai-viet.mjs`
 * nạp thẳng bằng Node. Thêm import kiểu đó là bước `npm run check` hỏng.
 *
 * Bài sai định dạng thì ném lỗi, build dừng: thà không lên web còn hơn lên một
 * trang vỡ hoặc tiêu đề quá dài.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type DoanChu =
  | { kieu: "chu"; chu: string }
  | { kieu: "dam"; chu: string }
  | { kieu: "link"; chu: string; href: string };

export type Khoi =
  | { kieu: "h2"; dong: DoanChu[] }
  | { kieu: "h3"; dong: DoanChu[] }
  | { kieu: "p"; dong: DoanChu[] }
  | { kieu: "ul"; muc: DoanChu[][] }
  | { kieu: "ol"; muc: DoanChu[][] };

export type BaiViet = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  keyword: string;
  khoi: Khoi[];
};

/** Layout nối " | Kẹo Gaming Gear" vào tiêu đề, audit đòi cả câu ≤ 70. */
const TIEU_DE_TOI_DA = 52;
const NGAY = /^\d{4}-\d{2}-\d{2}$/;
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function phanTichDong(dong: string): DoanChu[] {
  const kq: DoanChu[] = [];
  let truoc = 0;
  for (const m of dong.matchAll(INLINE)) {
    if (m.index > truoc) kq.push({ kieu: "chu", chu: dong.slice(truoc, m.index) });
    if (m[1] !== undefined) kq.push({ kieu: "dam", chu: m[1] });
    else {
      const href = m[3];
      if (!href.startsWith("/") && !/^https?:\/\//.test(href)) {
        throw new Error(`link "${href}" phải bắt đầu bằng / hoặc https://`);
      }
      kq.push({ kieu: "link", chu: m[2], href });
    }
    truoc = m.index + m[0].length;
  }
  if (truoc < dong.length) kq.push({ kieu: "chu", chu: dong.slice(truoc) });
  return kq;
}

export function phanTichThan(than: string): Khoi[] {
  const khoi: Khoi[] = [];
  let doan: string[] = [];
  const dongDoan = () => {
    if (doan.length) khoi.push({ kieu: "p", dong: phanTichDong(doan.join(" ")) });
    doan = [];
  };

  for (const dongGoc of than.split(/\r?\n/)) {
    const dong = dongGoc.trim();
    const muc = dong.match(/^(-|\d+\.)\s+(.*)$/);
    const tieuDe = dong.match(/^(#{1,6})\s+(.*)$/);

    if (!dong) {
      dongDoan();
      continue;
    }
    if (tieuDe) {
      dongDoan();
      // Trang đã có <h1> là tiêu đề bài, audit chặn trang có hai <h1>.
      if (tieuDe[1] !== "##" && tieuDe[1] !== "###") {
        throw new Error(`chỉ dùng ## hoặc ###, không dùng "${tieuDe[1]}"`);
      }
      khoi.push({ kieu: tieuDe[1] === "##" ? "h2" : "h3", dong: phanTichDong(tieuDe[2]) });
      continue;
    }
    if (muc) {
      dongDoan();
      const kieu = muc[1] === "-" ? "ul" : "ol";
      const cuoi = khoi.at(-1);
      if (cuoi?.kieu === kieu) cuoi.muc.push(phanTichDong(muc[2]));
      else khoi.push({ kieu, muc: [phanTichDong(muc[2])] });
      continue;
    }
    doan.push(dong);
  }
  dongDoan();
  return khoi;
}

export function phanTichBai(slug: string, noiDung: string): BaiViet {
  const loi = (lyDo: string) => new Error(`src/bai-viet/${slug}.md: ${lyDo}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw loi("tên file chỉ gồm a-z, 0-9 và dấu -");

  const m = noiDung.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw loi("thiếu khối frontmatter --- ở đầu file");

  const fm: Record<string, string> = {};
  for (const dong of m[1].split(/\r?\n/)) {
    const kv = dong.match(/^(\w+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }

  const { title, description, date, updated, keyword } = fm;
  if (!title || title.length > TIEU_DE_TOI_DA) throw loi(`title phải có và ≤ ${TIEU_DE_TOI_DA} ký tự`);
  if (!description || description.length < 50 || description.length > 160) {
    throw loi("description phải dài 50-160 ký tự");
  }
  if (!NGAY.test(date ?? "")) throw loi("date phải dạng YYYY-MM-DD");
  if (updated && !NGAY.test(updated)) throw loi("updated phải dạng YYYY-MM-DD");
  if (!keyword) throw loi("thiếu keyword");

  let khoi: Khoi[];
  try {
    khoi = phanTichThan(m[2]);
  } catch (e) {
    throw loi((e as Error).message);
  }
  return { slug, title, description, date, ...(updated ? { updated } : {}), keyword, khoi };
}

/** Mọi bài trong thư mục, mới nhất trước. Chưa có thư mục = chưa có bài. */
export function tatCaBaiViet(thuMuc = join(process.cwd(), "src", "bai-viet")): BaiViet[] {
  if (!existsSync(thuMuc)) return [];
  return readdirSync(thuMuc)
    .filter((f) => f.endsWith(".md"))
    .map((f) => phanTichBai(f.slice(0, -3), readFileSync(join(thuMuc, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBaiViet(slug: string): BaiViet | undefined {
  return tatCaBaiViet().find((b) => b.slug === slug);
}

/** Link nội bộ (bắt đầu bằng /) trong thân bài. */
export function lienKetNoiBo(bai: BaiViet): string[] {
  const dong = bai.khoi.flatMap((k) => ("muc" in k ? k.muc : [k.dong]));
  return dong.flat().flatMap((d) => (d.kieu === "link" && d.href.startsWith("/") ? [d.href] : []));
}

/** YYYY-MM-DD -> DD/MM/YYYY */
export const ngayVN = (ngay: string) => ngay.split("-").reverse().join("/");
