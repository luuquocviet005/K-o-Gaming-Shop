import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import type { Product } from "@/lib/products";
import { CloseIcon, FacebookIcon, ZaloIcon } from "@/components/icons";
import { danhThucMayChu } from "./may-chu";

/*
 * MỘT nút nổi duy nhất ở mọi cỡ màn: bấm vào mới bung ra Chat AI / Zalo /
 * Messenger. Đừng thêm nút nổi riêng — ba nút chồng nhau ở góc dưới chiếm
 * gần 1/5 chiều cao màn iPhone, đè tên món và che nửa nút "Thêm vào giỏ hàng".
 * Máy tính có thêm chữ "Nhắn shop" cạnh viên kẹo cho khách dễ nhận ra.
 * `gon`: máy tính cũng chỉ để nút tròn, không chữ (trang giỏ hàng).
 */
export function NutNoi({
  currentProduct,
  gon = false,
  onMoChat,
}: {
  currentProduct: Product | undefined;
  gon?: boolean;
  onMoChat: () => void;
}) {
  const [menu, setMenu] = useState(false);

  // Bấm Esc thì gập menu. Không cần gập khi đổi trang: lúc menu mở, lớp nền
  // phủ kín trang nên khách phải gập menu rồi mới bấm được link khác.
  useEffect(() => {
    if (!menu) return;
    const dong = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", dong);
    return () => window.removeEventListener("keydown", dong);
  }, [menu]);

  return (
    <>
      {/* Menu liên hệ, chỉ hiện sau khi bấm nút */}
      {menu && (
        <>
          {/* Bấm ra ngoài thì gập menu */}
          <div className="fixed inset-0" onClick={() => setMenu(false)} aria-hidden />
          <div id="menu-lien-he" className="relative mb-3 flex flex-col items-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                onMoChat();
              }}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-sm font-bold text-fg shadow-lg"
            >
              <span className="size-2 rounded-full bg-emerald-400" />
              Chat với Kẹo AI 🍬
            </button>
            <a
              href={site.social.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-sm font-bold text-fg shadow-lg"
            >
              <ZaloIcon width={18} height={18} />
              Nhắn Zalo
            </a>
            {/* Messenger nằm sát ngón tay nhất — chủ shop rep Messenger nhanh nhất */}
            <a
              href={site.social.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-on-primary shadow-lg"
            >
              <FacebookIcon width={18} height={18} />
              {currentProduct ? "Hỏi về món này" : "Nhắn Messenger"}
            </a>
          </div>
        </>
      )}
      <button
        type="button"
        onClick={() => {
          // Mở menu là lúc đánh thức máy chủ chat — khách chọn xong thì nó đã dậy
          if (!menu) danhThucMayChu();
          setMenu((m) => !m);
        }}
        aria-expanded={menu}
        aria-controls="menu-lien-he"
        aria-label={menu ? "Đóng menu liên hệ" : "Nhắn shop: mở menu chat AI, Zalo, Messenger"}
        className={`relative flex h-14 min-w-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-2xl text-on-primary shadow-lg transition duration-200 hover:bg-primary-hover active:scale-95 ${gon || menu ? "" : "lg:px-5"}`}
      >
        {menu ? (
          <CloseIcon width={22} height={22} />
        ) : (
          <>
            🍬
            {!gon && (
              <span className="hidden font-display text-base font-extrabold tracking-tight lg:inline">
                Nhắn shop
              </span>
            )}
            <span className="absolute right-0.5 top-0.5 flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex size-3 rounded-full bg-emerald-400" />
            </span>
          </>
        )}
      </button>
    </>
  );
}
