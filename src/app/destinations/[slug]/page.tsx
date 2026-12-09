import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Compass, MapPin, ShieldAlert } from "lucide-react";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Không tìm thấy điểm đến" };
  return {
    title: `${dest.name} | BEYOND THE PEAK`,
    description: dest.shortIntro,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const related = DESTINATIONS.filter((d) => d.slug !== dest.slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-midnight pt-24 pb-24 text-snow">
      {/* Hero Banner */}
      <div className="relative flex min-h-[60vh] w-full items-end overflow-hidden border-b border-mist/20 pb-12 pt-20">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={dest.image}
            alt={dest.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/55 to-midnight/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sandstone hover:text-snow"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Tất cả điểm đến
          </Link>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-sandstone">
            {dest.englishTag}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-snow sm:text-6xl lg:text-7xl">
            {dest.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-snow/85 sm:text-lg">
            {dest.shortIntro}
          </p>
        </div>
      </div>

      {/* Key Facts Strip */}
      <div className="border-b border-mist/20 bg-forest/50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-sandstone">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Vị trí
            </span>
            <p className="text-sm font-medium text-snow">{dest.location}</p>
          </div>
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-sandstone">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Độ cao tham khảo
            </span>
            <p className="font-display text-2xl font-semibold text-snow">
              {dest.elevation}
            </p>
            <p className="text-xs text-mist">{dest.elevationNote}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] text-sandstone">
              Độ khó tham khảo
            </span>
            <p className="text-base font-semibold text-snow">{dest.difficulty}</p>
            <p className="text-xs leading-relaxed text-mist">
              {dest.difficultyNote}
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Overview & Safety */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-snow sm:text-3xl">
                Tổng quan hành trình
              </h2>
              <p className="text-base leading-relaxed text-snow/85">
                {dest.editorialOverview}
              </p>
            </div>

            <div className="space-y-4 border-t border-mist/20 pt-8">
              <h3 className="text-xl font-semibold text-snow">
                Điểm nhấn trải nghiệm
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-snow/80">
                {dest.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-display text-sandstone">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6 border border-mist/20 bg-forest/45 p-6 sm:p-8 self-start">
            <div className="flex items-center gap-2.5 text-sandstone">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-lg font-semibold uppercase tracking-[0.12em]">
                Lưu ý an toàn
              </h2>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-snow/85">
              {dest.safetyConsiderations.map((note, idx) => (
                <li key={idx} className="flex gap-2.5 border-b border-mist/15 pb-3 last:border-b-0 last:pb-0">
                  <span className="text-sandstone">·</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-mist/20 pt-4 text-xs leading-relaxed text-mist">
              Lưu ý: Điều kiện đường mòn, quy định quản lý khu vực và thời tiết
              có thể thay đổi theo mùa. Hãy kiểm tra thông tin chính thức tại
              địa phương trước khi khởi hành.
            </p>
          </aside>
        </div>

        {/* Related Destinations */}
        <div className="mt-20 border-t border-mist/20 pt-14">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold text-snow">
              Những cung đường khác tại Việt Nam
            </h2>
            <Link
              href="/destinations"
              className="text-xs uppercase tracking-[0.2em] text-sandstone hover:text-snow"
            >
              Xem tất cả
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/destinations/${item.slug}`}
                className="group block space-y-3 border-b border-mist/20 pb-6"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-snow group-hover:text-sandstone">
                    {item.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-mist group-hover:text-sandstone" aria-hidden="true" />
                </div>
                <p className="text-xs text-mist">
                  {item.region} · {item.elevation}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
