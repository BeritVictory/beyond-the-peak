import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import { STORIES, getStoryBySlug } from "@/data/stories";

export async function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: "Không tìm thấy bài viết" };
  return {
    title: `${story.title} | BEYOND THE PEAK`,
    description: story.excerpt,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const related = STORIES.filter((s) => s.slug !== story.slug).slice(0, 3);

  return (
    <>
      <ReadingProgressBar />
      <article className="min-h-screen bg-midnight pt-28 pb-24 text-snow">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="space-y-5">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sandstone hover:text-snow"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Tất cả câu chuyện
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-mist">
              <span className="text-sandstone">{story.category}</span>
              <span>·</span>
              <span>{story.readTime}</span>
              <span>·</span>
              <span>{story.publishedLabel}</span>
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-snow sm:text-5xl">
              {story.title}
            </h1>

            <p className="text-lg font-light leading-relaxed text-snow/85 sm:text-xl">
              {story.subtitle}
            </p>
          </div>

          <div className="relative my-10 aspect-[16/9] w-full overflow-hidden bg-forest">
            <Image
              src={story.coverImage}
              alt={story.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-10 text-base leading-[1.85] text-snow/85 sm:text-lg">
            {story.sections.map((sec, idx) => (
              <section key={idx} className="space-y-5">
                {sec.heading && (
                  <h2 className="text-2xl font-semibold text-snow sm:text-3xl">
                    {sec.heading}
                  </h2>
                )}
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </section>
            ))}
          </div>

          <blockquote className="my-14 border-l-2 border-sandstone pl-6 py-2 text-xl font-light italic leading-relaxed text-snow sm:text-2xl">
            “{story.reflectionQuote}”
          </blockquote>

          {/* Related Stories */}
          <div className="mt-16 border-t border-mist/20 pt-12">
            <h2 className="mb-8 text-2xl font-semibold text-snow">
              Đọc tiếp những câu chuyện khác
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/stories/${item.slug}`}
                  className="group block space-y-3 border-b border-mist/20 pb-5"
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-sandstone">
                    <span>{item.category}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-mist group-hover:text-sandstone" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-snow group-hover:text-sandstone">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-mist">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
