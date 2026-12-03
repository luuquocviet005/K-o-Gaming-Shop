import type { Metadata } from "next";
import Link from "next/link";
import { ngayVN, tatCaBaiViet } from "@/lib/bai-viet";
import { Breadcrumbs } from "@/components/breadcrumbs";

const dsBai = tatCaBaiViet();

export const metadata: Metadata = {
  title: "Bài viết về gaming gear",
  description:
    "Kinh nghiệm chọn chuột, bàn phím, tai nghe gaming cũ và mới: cách kiểm tình trạng, so sánh, mẹo dùng, từ tiệm gear ở Đà Nẵng.",
  alternates: { canonical: "/bai-viet/" },
  // Chưa có bài thì trang rỗng, không cho Google lập chỉ mục.
  ...(dsBai.length ? {} : { robots: { index: false, follow: true } }),
};

export default function DanhSachBaiViet() {
  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Bài viết" }]} />

      <header className="mt-6 max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
          Bài viết về gaming gear
        </h1>
        <p className="mt-3 text-fg-muted">
          Kinh nghiệm chọn và kiểm gear cũ, mới mà tụi mình gom được khi bán hàng.
        </p>
      </header>

      {dsBai.length === 0 ? (
        <p className="mt-8 text-fg-muted">Chưa có bài viết nào.</p>
      ) : (
        <ul className="mt-8 grid max-w-3xl gap-6">
          {dsBai.map((b) => (
            <li key={b.slug} className="phieu p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-fg-subtle">
                {ngayVN(b.date)}
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-fg">
                <Link href={`/bai-viet/${b.slug}/`} className="hover:text-primary-ink">
                  {b.title}
                </Link>
              </h2>
              <p className="mt-2 text-fg-muted">{b.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
