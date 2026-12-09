import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StoriesSection } from "@/components/sections/StoriesSection";

export const metadata: Metadata = {
  title: "Câu chuyện từ đỉnh cao | BEYOND THE PEAK",
  description:
    "Chuyên mục bài viết biên tập về hành trình leo núi, vượt qua giới hạn bản thân và tinh thần sống hài hòa với thiên nhiên.",
};

export default function StoriesIndexPage() {
  return (
    <div className="min-h-screen bg-midnight pt-24 text-snow">
      <div className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sandstone hover:text-snow"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Quay lại trang chủ
        </Link>
      </div>
      <StoriesSection />
    </div>
  );
}
