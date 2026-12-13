import Link from "next/link";
import { lienKetNoiBo, tatCaBaiViet } from "@/lib/bai-viet";

/**
 * Bài viết có link tới trang này. Bài trỏ xuống danh mục, hãng, món thì trang
 * đó trỏ ngược lên bài: Google tìm thấy bài sớm hơn và hiểu bài là trang trả
 * lời cho cụm tìm kiếm chung (vd "bàn phím cơ đà nẵng"), không để trang hãng
 * tranh hạng với bài. Không bài nào nhắc thì không hiện gì.
 */
export function BaiVietNhacToi({ duongDan }: { duongDan: string }) {
  const dsBai = tatCaBaiViet().filter((b) => lienKetNoiBo(b).includes(duongDan));
  if (!dsBai.length) return null;

  return (
    <section className="mt-12">
      <h2 className="border-b border-dashed border-border-strong pb-3 font-display text-2xl font-extrabold tracking-tight text-fg">
        Bài viết liên quan
      </h2>
      <ul className="mt-4 space-y-2">
        {dsBai.map((b) => (
          <li key={b.slug}>
            <Link
              href={`/bai-viet/${b.slug}/`}
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              {b.title}
            </Link>
            <p className="text-sm text-fg-muted">{b.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
