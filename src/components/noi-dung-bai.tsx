import Link from "next/link";
import type { DoanChu, Khoi } from "@/lib/bai-viet";

const LINK = "font-medium text-primary-ink underline underline-offset-2 hover:text-fg";

function Dong({ dong }: { dong: DoanChu[] }) {
  return dong.map((d, i) => {
    if (d.kieu === "dam") return <strong key={i} className="font-semibold text-fg">{d.chu}</strong>;
    if (d.kieu === "chu") return d.chu;
    return d.href.startsWith("/") ? (
      <Link key={i} href={d.href} className={LINK}>
        {d.chu}
      </Link>
    ) : (
      <a key={i} href={d.href} target="_blank" rel="noopener" className={LINK}>
        {d.chu}
      </a>
    );
  });
}

/** Thân bài đã phân tích ở `src/lib/bai-viet.ts`, dựng thẳng thành phần tử React. */
export function NoiDungBai({ khoi }: { khoi: Khoi[] }) {
  return (
    <div className="space-y-4 leading-relaxed text-fg-muted">
      {khoi.map((k, i) => {
        if (k.kieu === "h2")
          return (
            <h2 key={i} className="border-b border-dashed border-border-strong pt-4 pb-2 font-display text-2xl font-extrabold tracking-tight text-fg">
              <Dong dong={k.dong} />
            </h2>
          );
        if (k.kieu === "h3")
          return (
            <h3 key={i} className="pt-2 font-display text-xl font-bold text-fg">
              <Dong dong={k.dong} />
            </h3>
          );
        if (k.kieu === "p")
          return (
            <p key={i}>
              <Dong dong={k.dong} />
            </p>
          );
        const DanhSach = k.kieu;
        return (
          <DanhSach key={i} className={`${k.kieu === "ul" ? "list-disc" : "list-decimal"} space-y-1.5 pl-6`}>
            {k.muc.map((m, j) => (
              <li key={j}>
                <Dong dong={m} />
              </li>
            ))}
          </DanhSach>
        );
      })}
    </div>
  );
}
