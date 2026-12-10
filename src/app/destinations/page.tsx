import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Khám phá Việt Nam | BEYOND THE PEAK",
  description:
    "Tổng hợp 10 ngọn núi tiêu biểu tại Việt Nam theo thứ tự từ Bắc vào Nam: Pu Si Lung, Lảo Thẩn, Kỳ Quan San, Tả Liên Sơn, Fansipan, Tà Chì Nhù, Bidoup – Núi Bà, Núi Bà Đen, Núi Chứa Chan và Núi Dinh.",
};

export default function DestinationsIndexPage() {
  return (
    <div className="min-h-screen bg-midnight pt-28 pb-24 text-snow">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 space-y-5 border-b border-mist/20 pb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sandstone hover:text-snow"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Quay lại trang chủ
          </Link>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-sandstone">
            EXPLORE VIETNAM · NORTH TO SOUTH
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-snow sm:text-6xl">
            Top 10 đỉnh núi Trekking đẹp nhất nên thử tại Việt Nam
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
            Thông tin tổng quan về vị trí, độ cao tham khảo, đặc trưng địa hình
            và các lưu ý an toàn cơ bản cho từng ngọn núi và cung đường tại Việt
            Nam.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.slug}
              className="group flex flex-col justify-between border-b border-mist/20 pb-8"
            >
              <Link href={`/destinations/${dest.slug}`} className="block space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                    <span className="inline-flex items-center gap-1 text-snow/90">
                      <MapPin className="h-3.5 w-3.5 text-sandstone" aria-hidden="true" />
                      {dest.region}
                    </span>
                    <span className="font-display text-sandstone">
                      {dest.elevation}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-2xl font-semibold text-snow group-hover:text-sandstone">
                    {dest.name}
                  </h2>
                  <ArrowUpRight className="h-4 w-4 text-mist group-hover:text-sandstone" aria-hidden="true" />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-mist">
                  Độ khó tham khảo: {dest.difficulty}
                </p>
                <p className="text-sm leading-relaxed text-snow/80">
                  {dest.shortIntro}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
