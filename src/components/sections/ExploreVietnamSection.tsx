import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";

export function ExploreVietnamSection() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="border-t border-mist/15 bg-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
              SECTION 04 · EXPLORE VIETNAM
            </p>
            <h2
              id="explore-heading"
              className="text-3xl font-semibold tracking-tight text-snow sm:text-5xl"
            >
              Những đỉnh núi gọi tên hành trình
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-mist">
              Từ dãy Hoàng Liên Sơn hùng vĩ đến những trảng cỏ cao nguyên Nam
              Trung Bộ, mỗi cung đường mang một sắc thái địa hình và bài học
              riêng.
            </p>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sandstone hover:text-snow"
            >
              Xem toàn bộ 6 điểm đến
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {DESTINATIONS.map((dest, idx) => {
            const spanClass =
              idx === 0 || idx === 5
                ? "md:col-span-7"
                : idx === 1 || idx === 4
                ? "md:col-span-5"
                : "md:col-span-6";

            return (
              <article
                key={dest.slug}
                className={`group flex flex-col justify-between border-b border-mist/20 pb-8 ${spanClass}`}
              >
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="block space-y-5 focus-visible:outline-sandstone"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest">
                    <Image
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-snow/90">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 text-sandstone"
                          aria-hidden="true"
                        />
                        {dest.region}
                      </span>
                      <span className="font-display text-sandstone">
                        {dest.elevation}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-semibold text-snow transition-colors group-hover:text-sandstone sm:text-3xl">
                        {dest.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-mist group-hover:text-sandstone">
                        Chi tiết
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.18em] text-mist">
                      Độ khó tham khảo: {dest.difficulty}
                    </p>
                    <p className="text-sm leading-relaxed text-snow/80">
                      {dest.shortIntro}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
