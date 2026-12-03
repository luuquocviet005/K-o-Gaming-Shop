import type { Metadata } from "next";
import Link from "next/link";
import { getBaiViet, ngayVN, tatCaBaiViet } from "@/lib/bai-viet";
import { site, ANH_CHIA_SE, anhDayDu } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NoiDungBai } from "@/components/noi-dung-bai";

export const dynamicParams = false;

/**
 * `output: "export"` không cho trả mảng rỗng. Chưa có bài thì sinh một trang giữ
 * chỗ `noindex`, không link nào trỏ tới. Không dùng notFound() ở đây: bản xuất
 * tĩnh của nó thiếu `lang` và `<h1>`, audit chặn.
 */
export function generateStaticParams() {
  const ds = tatCaBaiViet().map((b) => ({ slug: b.slug }));
  return ds.length ? ds : [{ slug: "chua-co-bai" }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const bai = getBaiViet(slug);
  if (!bai)
    return {
      title: "Chưa có bài viết",
      description: "Mục bài viết của Kẹo Gaming Gear chưa có bài nào. Xem các món gear cũ và mới đang bán ở trang danh mục.",
      robots: { index: false, follow: true },
    };

  const anh = anhDayDu(ANH_CHIA_SE);
  return {
    title: bai.title,
    description: bai.description,
    alternates: { canonical: `/bai-viet/${bai.slug}/` },
    openGraph: {
      type: "article",
      title: bai.title,
      description: bai.description,
      url: `${site.url}/bai-viet/${bai.slug}/`,
      publishedTime: bai.date,
      modifiedTime: bai.updated ?? bai.date,
      images: [{ url: anh, width: 1200, height: 630, alt: bai.title }],
    },
    twitter: { card: "summary_large_image", title: bai.title, description: bai.description, images: [anh] },
  };
}

export default async function TrangBaiViet(props: Props) {
  const { slug } = await props.params;
  const bai = getBaiViet(slug);
  if (!bai)
    return (
      <div className="container-page py-8 lg:py-12">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-fg">Chưa có bài viết</h1>
        <p className="mt-6">
          <Link href="/danh-muc/" className="font-semibold text-primary-ink underline underline-offset-2">
            Xem tất cả sản phẩm
          </Link>
        </p>
      </div>
    );

  const lienQuan = tatCaBaiViet()
    .filter((b) => b.slug !== bai.slug)
    .slice(0, 3);
  const url = `${site.url}/bai-viet/${bai.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: bai.title,
    description: bai.description,
    datePublished: bai.date,
    dateModified: bai.updated ?? bai.date,
    inLanguage: "vi",
    image: anhDayDu(ANH_CHIA_SE),
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: site.name, url: `${site.url}/` },
    publisher: { "@type": "Organization", name: site.name, url: `${site.url}/` },
  };

  return (
    <div className="container-page py-8 lg:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Breadcrumbs items={[{ label: "Bài viết", href: "/bai-viet/" }, { label: bai.title }]} />

      <article className="phieu mt-6 max-w-3xl p-6 sm:p-8">
        <header>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-fg-subtle">
            <time dateTime={bai.date}>{ngayVN(bai.date)}</time>
            {bai.updated && (
              <>
                {" · Cập nhật "}
                <time dateTime={bai.updated}>{ngayVN(bai.updated)}</time>
              </>
            )}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
            {bai.title}
          </h1>
          <p className="mt-3 border-t border-dashed border-border-strong pt-3 text-fg-muted">
            {bai.description}
          </p>
        </header>
        <div className="mt-6 max-w-[68ch]">
          <NoiDungBai khoi={bai.khoi} />
        </div>
      </article>

      {lienQuan.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="border-b border-dashed border-border-strong pb-3 font-display text-2xl font-extrabold tracking-tight text-fg">
            Bài liên quan
          </h2>
          <ul className="mt-6 grid gap-4">
            {lienQuan.map((b) => (
              <li key={b.slug}>
                <Link href={`/bai-viet/${b.slug}/`} className="font-semibold text-fg hover:text-primary-ink">
                  {b.title}
                </Link>
                <p className="mt-1 text-sm text-fg-muted">{b.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
