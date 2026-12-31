import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PhimKeo } from "@/components/tam-lot";

export const metadata: Metadata = {
  title: "Giỏ hàng",
  description: "Xem lại các sản phẩm bạn đã chọn tại Kẹo Gaming Gear.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    // min-h đẩy chân trang ra ngoài màn đầu: lúc đọc giỏ xong, khung chờ đổi chiều
    // cao thì chân trang không nhảy trước mắt khách. 9.5rem = đầu trang + mt-20 của chân trang.
    <div className="container-page min-h-[calc(100svh-9.5rem)] py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Giỏ hàng" }]} />
      <div className="tam-lot mt-6 px-6 py-6 sm:px-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-dai-dam-chu sm:text-4xl">
          Giỏ hàng của bạn
        </h1>
        <PhimKeo className="absolute -bottom-4 right-6 hidden w-32 sm:block" />
      </div>
      <CartView />
    </div>
  );
}
