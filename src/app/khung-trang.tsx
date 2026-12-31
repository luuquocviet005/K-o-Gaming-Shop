import type { Viewport } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site, ANH_CHIA_SE, LOGO_THUONG_HIEU } from "@/lib/site";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DoLuotKhach } from "@/components/do-luot-khach";
import { DoLienHe } from "@/components/do-lien-he";
import { AiChatbox } from "@/components/ai-chatbox";
import { themeInitScript } from "@/components/theme-toggle";

// Font được tải về lúc build và self-host -> không gọi ra Google khi người dùng
// truy cập (nhanh hơn, không lộ IP người dùng cho bên thứ ba).
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Tiêu đề: Bricolage Grotesque, có bộ ký tự vietnamese.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

// Giá, nhãn tình trạng, số liệu trên "phiếu": chữ đơn cách như phiếu kiểm hàng.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
  variable: "--font-mono-phieu",
  display: "swap",
});

export const viewportChung: Viewport = {
  // Không đặt maximumScale/userScalable — người dùng phải luôn phóng to được
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fde9f1" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1218" },
  ],
};

/**
 * Khai báo cửa hàng cho Google.
 *
 * Đây là một tiệm có địa chỉ thật, không phải shop online thuần. Khai kiểu
 * `Store` giúp Google hiểu đúng và có cơ sở hiện khung thông tin cửa hàng
 * (tên, địa chỉ, giờ mở cửa, số điện thoại) khi khách tìm theo tên shop —
 * thay vì chỉ một dòng link trơ trọi.
 *
 * `sameAs` nối tới Facebook/TikTok để Google biết mấy trang đó là cùng một
 * cửa hàng, gom uy tín về một mối.
 *
 * Tên chính phải trùng tên miền keogaminggear.com và tên trên hồ sơ Google
 * Business ("Kẹo Gaming Gear"). Lệch tên thì Google hay đoán là hai tiệm khác
 * nhau: chậm xác minh hồ sơ doanh nghiệp, chia nhỏ uy tín thương hiệu, và
 * khách gõ đúng tên shop vẫn không ra. `alternateName` giữ tên cũ "Kẹo Gaming
 * Shop" để ai còn gõ tên đó vẫn khớp.
 *
 * Mọi số liệu ở đây lấy từ src/lib/site.ts — không bịa, không ghi thứ shop
 * không làm được.
 */
const jsonLdCuaHang = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${site.url}/#cua-hang`,
  name: site.name,
  alternateName: "Kẹo Gaming Shop",
  description: site.description,
  url: site.url,
  image: `${site.url}${ANH_CHIA_SE}`,
  logo: `${site.url}${LOGO_THUONG_HIEU}`,
  telephone: site.contact.phone.replace(/\s/g, ""),
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lô 19 B2 124 Khu đô thị công nghệ FPT, phường Hoà Hải",
    addressLocality: "Quận Ngũ Hành Sơn",
    addressRegion: "Đà Nẵng",
    addressCountry: "VN",
  },
  geo: {
    "@type": "GeoCoordinates",
    ...site.contact.geo,
  },
  hasMap: site.contact.mapUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  currenciesAccepted: "VND",
  sameAs: [site.contact.mapsCidUrl, site.social.facebook, site.social.tiktok],
};

/** Khai tên website để Google hiện đúng tên shop trong kết quả tìm kiếm. */
const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: "Kẹo Gaming Shop",
  url: site.url,
  inLanguage: "vi-VN",
  publisher: { "@id": `${site.url}/#cua-hang` },
};

/**
 * Khung chung của mọi trang: font, menu, chân trang, giỏ hàng, đo lượt khách.
 *
 * Tách riêng vì trang 404 (global-not-found.tsx) không đi qua layout.tsx mà
 * phải tự dựng <html> — dùng chung khung này để 404 trông y hệt trang thường.
 */
export function KhungTrang({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Đặt theme trước khi trang vẽ, tránh nháy sáng khi đang ở chế độ tối */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCuaHang) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body className={`${beVietnam.variable} ${bricolage.variable} ${plexMono.variable} antialiased`}>
        <a
          href="#noi-dung"
          className="sr-only-focusable left-4 top-4 z-[100] rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary"
        >
          Bỏ qua, tới nội dung chính
        </a>

        {/* Sọc kẹo trên đỉnh trang — thuần trang trí */}
        <div aria-hidden="true" className="soc-keo h-1.5 w-full" />

        <CartProvider>
          <Header />
          <main id="noi-dung" className="relative">
            <div aria-hidden="true" className="nen-cham pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]" />
            {children}
          </main>
          <Footer />
          <AiChatbox />
        </CartProvider>

        {/* Đo lượt khách — im lặng hoàn toàn khi site.ga4 còn trống */}
        <DoLuotKhach />
        <DoLienHe />
      </body>
    </html>
  );
}
