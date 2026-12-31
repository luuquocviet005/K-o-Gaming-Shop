import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  tieuDeSanPham,
  getCategory,
  getProduct,
  getSoldProduct,
  linkTrangHang,
  products,
  relatedProducts,
  soldProducts,
  toCard,
} from "@/lib/products";
import { formatGia } from "@/lib/format";
import { site, ANH_CHIA_SE, anhDayDu, anhChiaSeSanPham } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BaiVietNhacToi } from "@/components/bai-viet-nhac-toi";
import { ThuVienAnh } from "@/components/thu-vien-anh";
import { KeBay, KeoGoi, PhimKeo, SwitchRoi } from "@/components/tam-lot";
import { ProductCard } from "@/components/product-card";
import { ProductPurchase } from "@/components/product-purchase";
import { ChiTietMon, NhanTinhTrang, PhanLoaiProvider } from "@/components/phan-loai";
import { TrangDaBan } from "@/components/trang-da-ban";
import { CheckIcon, InfoIcon, MapPinIcon } from "@/components/icons";

/*
 * Dựng trang cho CẢ hàng đang bán lẫn hàng đã bán.
 *
 * Hàng đã bán vẫn cần một trang thật, vì Google đã lập chỉ mục đường dẫn đó và
 * khách còn giữ link cũ trên Facebook/Zalo. Bỏ đi là mỗi lần bán được hàng lại
 * đẻ thêm một link chết.
 */
// Đường dẫn ngoài generateStaticParams -> 404 ngay, giống hệt bản tĩnh. Thiếu
// dòng này thì ở chế độ máy chủ (Hostinger) slug lạ vẫn được dựng trang rồi
// mới notFound(), và trang 404 mang tiêu đề trang chủ.
export const dynamicParams = false;

export function generateStaticParams() {
  return [...products, ...soldProducts].map((p) => ({ slug: p.slug }));
}

/** Xem ghi chú ở src/app/danh-muc/[slug]/page.tsx về lý do không dùng PageProps */
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);

  // Món đã bán: vẫn cho Google đọc trang, nhưng nói rõ ngay ở tiêu đề là hết
  // hàng để khách khỏi bấm vào rồi thất vọng.
  if (!product) {
    const daBan = getSoldProduct(slug);
    if (daBan) {
      // Có hãng trong tiêu đề: khách gõ "everglide ae61" chứ ít ai gõ mỗi "ae61 pro".
      // ≤ 43 ký tự để cả câu kèm " (đã bán)" và tên shop vẫn ≤ 70.
      const coHang = daBan.hang && !/không rõ/i.test(daBan.hang) && !daBan.ten.toLowerCase().includes(daBan.hang.toLowerCase());
      const tenDayDu = coHang ? `${daBan.hang} ${daBan.ten}` : daBan.ten;
      const tieuDeDaBan = `${tenDayDu.length <= 43 ? tenDayDu : daBan.ten} (đã bán)`;
      const moTaDaBan = `${daBan.hang} ${daBan.ten} đã bán rồi. Xem những món tương tự đang còn tại ${site.name} — hàng cũ và mới, ghi rõ tình trạng thật, cho test trước khi trả tiền.`;
      return {
        title: tieuDeDaBan,
        description: moTaDaBan,
        alternates: { canonical: `/san-pham/${daBan.slug}/` },
        openGraph: {
          title: tieuDeDaBan,
          description: moTaDaBan,
          url: `${site.url}/san-pham/${daBan.slug}/`,
          images: [
            {
              url: daBan.anh
                ? anhChiaSeSanPham(daBan)
                : anhDayDu(ANH_CHIA_SE),
              width: 1200,
              height: 630,
              alt: `${daBan.hang} ${daBan.ten}`,
            },
          ],
        },
        twitter: { card: "summary_large_image", title: tieuDeDaBan },
      };
    }
    return { title: "Không tìm thấy sản phẩm" };
  }

  /*
   * Mô tả hiện dưới tiêu đề trong kết quả Google.
   *
   * Món nào Sheet bỏ trống ô Tình trạng và ô Ghi chú thì phần đầu chỉ còn
   * chừng 50 ký tự — Google cắt bỏ và tự bịa mô tả khác từ nội dung trang,
   * thường ra một câu chẳng ăn nhập gì. Nên luôn nối thêm tên danh mục và một
   * câu về cách shop bán, cho đủ dài và đúng sự thật.
   */
  const danhMuc = getCategory(product.danhMuc);

  const phanChinh = [
    product.hang,
    product.ten,
    product.tinhTrang,
    `giá ${formatGia(product)}`,
    `hàng ở ${product.diaDiem}`,
    product.moTa,
    product.note,
  ]
    .filter(Boolean)
    .map((s) => String(s).replace(/\s+/g, " ").trim())
    .join(" · ");

  const phanThem = [
    danhMuc ? `${danhMuc.name} tại ${site.name}.` : `${site.name}.`,
    "Cho test trước khi trả tiền.",
  ].join(" ");

  /*
   * Google cắt mô tả quanh mốc 160 ký tự. Tự cắt trước thì chủ động hơn, nhưng
   * phải cắt ở RANH GIỚI CÂU — cắt giữa chừng ra "cho test trước khi trả" thì
   * trông như trang bị lỗi. Không câu nào vừa thì bỏ hẳn phần thêm.
   */
  const day = `${phanChinh}. ${phanThem}`;
  const moTa =
    day.length <= 158
      ? day
      : `${phanChinh}. ${danhMuc?.name ?? site.name}`.slice(0, 158);

  // Ảnh cho thẻ xem trước trên Facebook / Messenger / Zalo. Món chưa có ảnh
  // thật thì rơi về tấm mặc định của shop, chứ không để trống.
  const coAnh = Boolean(product.anh);
  const anhChiaSe = coAnh
    ? anhChiaSeSanPham(product)
    : anhDayDu(ANH_CHIA_SE);
  const tieuDe = `${product.ten} — ${formatGia(product)}`;

  return {
    title: tieuDeSanPham(product),
    description: moTa,
    alternates: { canonical: `/san-pham/${product.slug}/` },
    openGraph: {
      type: "website",
      title: tieuDe,
      description: moTa,
      url: `${site.url}/san-pham/${product.slug}/`,
      images: [
        {
          url: anhChiaSe,
          width: 1200,
          height: 630,
          alt: `${product.hang} ${product.ten}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: tieuDe,
      description: moTa,
      images: [anhChiaSe],
    },
  };
}

export default async function ProductPage(props: Props) {
  const { slug } = await props.params;
  const product = getProduct(slug);

  // Đã bán -> trang "đã bán" kèm gợi ý món thay thế, KHÔNG phải 404
  if (!product) {
    const daBan = getSoldProduct(slug);
    if (daBan) return <TrangDaBan product={daBan} />;
    notFound();
  }

  const category = getCategory(product.danhMuc);
  const trangHang = linkTrangHang(product.hang);
  const related = relatedProducts(product, 4);

  // Dữ liệu có cấu trúc giúp Google hiện giá ngay trên kết quả tìm kiếm.
  // `itemCondition` khai báo đúng hàng mới hay hàng cũ — khai sai là vi phạm
  // chính sách mua sắm của Google.
  // Google chỉ hiện ảnh kèm kết quả tìm kiếm khi có trường `image`, và địa chỉ
  // phải đầy đủ tên miền chứ không phải đường dẫn tương đối.
  // Món nhiều phân loại: gom ảnh của mọi phân loại (bỏ trùng — ảnh chung như
  // hộp, phụ kiện nằm trong bộ ảnh của từng phân loại)
  const anhGoc = product.phanLoai
    ? [...new Set(product.phanLoai.flatMap((v) => v.anhs ?? (v.anh ? [v.anh] : [])))]
    : (product.anhs ?? (product.anh ? [product.anh] : []));
  const anhChoGoogle = anhGoc.map(anhDayDu);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.hang} ${product.ten}`,
    // Phần lớn món để trống Mô tả/Ghi chú trên Sheet — khi đó vẫn ghép một
    // câu đủ ý từ dữ liệu thật (loại, tình trạng, giá, nơi có hàng)
    description: [
      product.moTa,
      product.note,
      `${product.hang} ${product.ten}${product.tinhTrang ? `, tình trạng: ${product.tinhTrang}` : ""}. Giá ${formatGia(product)}, hàng ở ${product.diaDiem}. Cho test trước khi trả tiền, ship COD toàn quốc.`,
    ]
      .filter(Boolean)
      .join(" "),
    ...(anhChoGoogle.length > 0 && { image: anhChoGoogle }),
    brand: { "@type": "Brand", name: product.hang },
    ...(product.gia > 0 && {
      offers: {
        // Món có khoảng giá (nhiều phân loại) khai AggregateOffer để khớp giá trên trang
        ...(product.giaToiDa && product.giaToiDa > product.gia
          ? {
              "@type": "AggregateOffer",
              lowPrice: product.gia,
              highPrice: product.giaToiDa,
            }
          : { "@type": "Offer", price: product.gia }),
        priceCurrency: "VND",
        itemCondition:
          product.nhomTinhTrang === "moi"
            ? "https://schema.org/NewCondition"
            : "https://schema.org/UsedCondition",
        availability:
          product.soLuong > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        url: `${site.url}/san-pham/${product.slug}/`,
        // Khớp mục "Đổi trả" ở /chinh-sach và chính sách trả hàng trên Merchant
        // Center: 3 ngày, chỉ khi hàng sai mô tả (không nhận đổi ý); shop chịu
        // ship gửi trả. Đổi chính sách thì sửa cả ba nơi.
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "VN",
          returnPolicyCategory:
            "https://schema.org/MerchantReturnFiniteReturnWindow",
          merchantReturnDays: 3,
          returnMethod: "https://schema.org/ReturnByMail",
          returnFees: "https://schema.org/FreeReturn",
          refundType: "https://schema.org/FullRefund",
        },
      },
    }),
  };

  return (
    <div className="container-page py-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Tất cả sản phẩm", href: "/danh-muc/" },
          ...(category
            ? [{ label: category.name, href: `/danh-muc/${category.slug}/` }]
            : []),
          { label: `${product.hang} ${product.ten}` },
        ]}
      />

      {/* Bọc cả lưới: ảnh, giá, bảng thông tin cùng đổi theo phân loại đang chọn */}
      <PhanLoaiProvider product={product}>
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {/* ── Ảnh ── */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          {/* Ảnh dán trên tấm lót như mặt bàn trang chủ; ba phím nằm ở mép dưới, dưới ảnh */}
          <div className="tam-lot px-5 pb-16 pt-6 sm:px-9 sm:pb-20 sm:pt-9">
            <div className="relative">
              <div className="absolute left-4 top-4 z-10">
                <NhanTinhTrang product={product} />
              </div>

              <ThuVienAnh product={product} />
              <span aria-hidden className="bang-dinh" />
            </div>
            <PhimKeo className="absolute -bottom-3 left-8 w-32 sm:left-10 sm:w-40" />
            <SwitchRoi className="absolute bottom-3 right-10 w-8 rotate-12 sm:w-9" />
          </div>

          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            <li className="flex items-center gap-2.5 rounded-lg border-2 border-fg bg-surface p-3.5 text-xs leading-snug text-fg-muted">
              <MapPinIcon width={19} height={19} className="shrink-0 text-primary" />
              Hàng ở {product.diaDiem}: qua test trực tiếp, ở tỉnh thì nhắn tụi mình gửi ảnh thật trước khi chốt
            </li>
            <li className="flex items-center gap-2.5 rounded-lg border-2 border-fg bg-surface p-3.5 text-xs leading-snug text-fg-muted">
              <CheckIcon width={19} height={19} className="shrink-0 text-primary" />
              Mô tả sai tình trạng thì tụi mình chịu trách nhiệm
            </li>
          </ul>
        </div>

        {/* ── Thông tin & mua ── */}
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-fg-subtle">
            {trangHang ? (
              <Link href={trangHang} className="underline-offset-4 hover:text-primary-ink hover:underline">
                {product.hang}
              </Link>
            ) : (
              product.hang
            )}
          </p>
          {/* pr-16 chừa chỗ cho nút tròn nổi ở góc phải di động, kẻo nó đè tên món */}
          <h1 className="mt-2 pr-16 font-display text-3xl font-extrabold leading-tight tracking-tight text-fg sm:text-4xl lg:pr-0">
            {tieuDeSanPham(product)}
          </h1>

          <ProductPurchase product={product} soDaBan={soldProducts.length} />

          <ChiTietMon product={product} tenNhom={category?.name} />

          <p className="phieu mt-6 flex gap-2.5 px-4 py-3.5 text-sm leading-relaxed text-fg-muted">
            <InfoIcon width={18} height={18} className="mt-px shrink-0 text-fg-subtle" />
            <span>
              Thông tin lấy từ bảng hàng của shop. Cần biết thêm chi tiết nào — số
              lần dùng, phụ kiện kèm theo, ảnh thật — cứ{" "}
              <a
                href={site.social.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                nhắn Messenger
              </a>{" "}
              (rep nhanh nhất),{" "}
              <a
                href={site.social.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Zalo
              </a>{" "}
              hoặc gọi{" "}
              <a
                href={site.contact.phoneHref}
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                {site.contact.phone}
              </a>
              .
            </span>
          </p>
        </div>
      </div>
      </PhanLoaiProvider>

      {/* ── Sản phẩm liên quan ── */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
            Món khác cùng nhóm
            <KeoGoi className="ml-3 w-9 -rotate-12 align-middle" />
          </h2>
          {/* Số cột theo đúng số món: hàng cùng nhóm có khi chỉ còn 2-3 món, để 4 cột
              thì lưới chừa một ô trống bên phải. Class phải viết nguyên văn để Tailwind
              sinh ra, nên dùng bảng tra thay vì nội suy chuỗi. */}
          <div
            className={`mt-7 grid items-start gap-4 ${
              {
                1: "max-w-xs",
                2: "grid-cols-2 sm:max-w-xl",
                3: "grid-cols-2 lg:grid-cols-3",
              }[related.length] ?? "grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {related.map((p) => (
              <ProductCard key={p.id} product={toCard(p)} />
            ))}
          </div>
          <KeBay className="mt-10" />
        </section>
      )}

      <BaiVietNhacToi duongDan={`/san-pham/${product.slug}/`} />

      {/* Nút Messenger + Zalo nổi trên di động đã gộp vào nút chat chung
          (ai-chatbox/nut-noi.tsx) — ba nút xếp chồng che mất nút "Thêm vào giỏ hàng". */}
    </div>
  );
}
