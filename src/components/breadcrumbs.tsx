import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons";
import { site } from "@/lib/site";

export type Crumb = { label: string; href?: string };

/**
 * Thanh đường dẫn kèm JSON-LD BreadcrumbList dựng từ CHÍNH các mục đang hiện,
 * để Google hiện "keogaminggear.com › Bàn phím › ..." thay cho URL dài, và
 * schema không bao giờ lệch với thứ khách thấy. Trang nào có thanh này thì đừng
 * tự khai BreadcrumbList riêng: trùng hai bản.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const tatCa: Crumb[] = [{ label: "Trang chủ", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // Mục cuối là trang hiện tại: Google cho phép bỏ `item`
    itemListElement: tatCa.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href && i < tatCa.length - 1 && { item: `${site.url}${c.href}` }),
    })),
  };

  return (
    <nav aria-label="Đường dẫn trang">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1 text-sm text-fg-muted">
        <li>
          <Link href="/" className="transition-colors hover:text-primary-ink">
            Trang chủ
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRightIcon
              width={15}
              height={15}
              className="text-fg-subtle"
            />
            {item.href && i < items.length - 1 ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-primary-ink"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-fg">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
