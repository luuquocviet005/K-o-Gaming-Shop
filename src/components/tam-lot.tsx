import type { CSSProperties, ReactNode } from "react";
import type { Product } from "@/lib/products";
import { formatGia } from "@/lib/format";
import { ProductMedia } from "@/components/product-art";

/**
 * Bộ đồ trang trí dùng chung: tấm lót chuột có chỉ may (lớp `tam-lot` trong
 * globals.css), ba phím xếp tên tiệm và ảnh món kiểu polaroid. Trang nào cũng
 * lấy từ đây để cả web nhìn ra một tiệm.
 */

const PHIM = [
  { chu: "K", x: 4, y: 20, goc: -9, mat: "var(--surface)", than: "var(--vi-bacha-nen)", mauChu: "var(--fg)" },
  { chu: "Ẹ", x: 76, y: 6, goc: 5, mat: "var(--primary)", than: "var(--primary-hover)", mauChu: "var(--on-primary)" },
  { chu: "O", x: 148, y: 22, goc: -4, mat: "var(--surface)", than: "var(--vi-caramel-nen)", mauChu: "var(--fg)" },
];

/** Ba phím K-Ẹ-O. Thuần trang trí nên ẩn với trình đọc màn hình. */
export function PhimKeo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 214 88"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none overflow-visible drop-shadow-[3px_4px_0_var(--border-strong)] ${className}`}
    >
      {PHIM.map((p) => (
        <g
          key={p.chu}
          transform={`translate(${p.x} ${p.y}) rotate(${p.goc} 30 30) scale(1.3)`}
          stroke="var(--fg)"
          strokeWidth="1.6"
        >
          <rect x="1" y="6" width="44" height="40" rx="9" fill={p.than} />
          <rect x="5" y="1" width="36" height="33" rx="7" fill={p.mat} />
          <text
            x="23"
            y="25.5"
            textAnchor="middle"
            stroke="none"
            fill={p.mauChu}
            className="font-display text-[21px] font-extrabold"
          >
            {p.chu}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Một con switch rời, nằm cạnh ba phím ở mặt bàn trang chủ */
export function SwitchRoi({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 52"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--fg)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none overflow-visible drop-shadow-[3px_4px_0_var(--border-strong)] ${className}`}
    >
      <path d="M10 44v7M28 44v7" />
      <rect x="1" y="18" width="36" height="27" rx="5" fill="var(--lot-de-switch)" />
      <rect x="5" y="9" width="28" height="19" rx="4" fill="var(--surface)" />
      <rect x="12" y="1" width="14" height="13" rx="2.5" fill="var(--lot-truc-switch)" />
      <path d="M19 4v7M15.5 7.5h7" />
    </svg>
  );
}

const VI_KEO = {
  dau: "var(--primary)",
  bacha: "var(--vi-bacha-nen)",
  caramel: "var(--vi-caramel-nen)",
};

/** Viên kẹo gói giấy: chấm nhỏ cạnh tiêu đề khối và trên mặt kệ */
export function KeoGoi({ vi = "dau", className = "" }: { vi?: keyof typeof VI_KEO; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 28"
      aria-hidden="true"
      focusable="false"
      fill={VI_KEO[vi]}
      stroke="var(--fg)"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={`pointer-events-none inline-block shrink-0 ${className}`}
    >
      <path d="M14 14 3 6l2 8-2 8zM34 14l11-8-2 8 2 8z" />
      <circle cx="24" cy="14" r="11" />
      <path d="M18 7c4 3 4 10 0 14M27 4c4 5 4 15 0 20" fill="none" />
    </svg>
  );
}

/** Kệ bày hàng có hai viên kẹo để quên trên mặt kệ */
export function KeBay({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative ${className}`}>
      <KeoGoi vi="caramel" className="absolute bottom-full right-24 w-8 -rotate-6" />
      <KeoGoi vi="bacha" className="absolute bottom-full right-12 w-9 rotate-6" />
      <div className="h-3 rounded-full bg-surface-3 shadow-[0_4px_0_0_var(--border)]" />
    </div>
  );
}

/** Ba tấm ảnh xếp lệch bên phải đầu trang; tấm giữa hạ xuống cho giống xếp tay */
const VI_TRI = [
  { cls: "mt-1", goc: "-5deg" },
  { cls: "mt-6", goc: "4deg" },
  { cls: "mt-0", goc: "-3deg" },
];

/**
 * Đầu trang con: tiêu đề nằm trên tấm lót, bên phải là ảnh hàng thật hoặc linh vật.
 * Ảnh chỉ để trang trí (món nào cũng có trong lưới bên dưới) nên không gắn link
 * và chỉ hiện từ màn lớn; di động nhường chỗ cho danh sách hàng.
 */
export function DauTrang({
  tieuDe,
  nhan,
  mon = [],
  children,
}: {
  tieuDe: ReactNode;
  /** Dòng nhãn nhỏ phía trên tiêu đề */
  nhan?: ReactNode;
  mon?: Product[];
  children?: ReactNode;
}) {
  return (
    <header className="tam-lot mt-8 px-6 pb-7 pt-9 text-dai-dam-chu sm:px-10 sm:py-10 lg:flex lg:min-h-[15rem] lg:items-center lg:justify-between lg:gap-10">
      <PhimKeo className="absolute -top-5 right-5 w-24 sm:right-8 sm:w-32 lg:-bottom-5 lg:left-9 lg:right-auto lg:top-auto" />
      <div className="max-w-2xl lg:pb-6">
        {nhan && (
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-dai-dam-mo">{nhan}</p>
        )}
        <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">{tieuDe}</h1>
        <div className="mt-3 space-y-1.5 text-dai-dam-mo">{children}</div>
      </div>

      <div aria-hidden className="pointer-events-none hidden shrink-0 items-start gap-3 lg:-my-6 lg:flex">
        {mon.map((p, i) => (
          <span
            key={p.id}
            className={`tem-dan block w-40 overflow-hidden rounded-xl border-2 border-fg bg-surface text-fg shadow-[4px_5px_0_0_var(--border-strong)] ${VI_TRI[i % 3].cls}`}
            style={{ "--goc": VI_TRI[i % 3].goc } as CSSProperties}
          >
            <span className="block aspect-square p-2.5">
              <ProductMedia product={p} sizes="160px" nho />
            </span>
            <span className="flex justify-end border-t-2 border-dashed border-border-strong px-2 py-1.5">
              <span className="rounded-md bg-primary px-1.5 py-0.5 font-mono text-xs font-bold text-on-primary">
                {formatGia(p)}
              </span>
            </span>
          </span>
        ))}
        {mon.length === 0 && (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img src="/mascot.png" alt="" width={551} height={1200} className="mr-10 h-60 w-auto drop-shadow-md" />
        )}
      </div>
    </header>
  );
}
