import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { MagneticButton } from "../ui/MagneticButton";

export function FinalSummitSection() {
  return (
    <section
      aria-label="Lời kết hành trình"
      className="relative flex min-h-[85vh] w-full items-center overflow-hidden border-t border-mist/20 bg-midnight py-24"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={MEDIA_ASSETS.finalSummit.image}
          alt={MEDIA_ASSETS.finalSummit.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-midnight/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-sandstone">
            SECTION 10 · LEAVE NO TRACE
          </p>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6.2rem)] font-bold uppercase leading-[0.95] text-snow">
            THE PEAK IS ONLY THE BEGINNING.
          </h2>
          <p className="text-xl font-light text-snow/90 sm:text-3xl">
            “Đỉnh núi chỉ là sự khởi đầu.”
          </p>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-snow/80 sm:text-base">
            Chạm đến đỉnh cao không phải để lưu lại tên mình trên vách đá, mà để
            mang về sự điềm tĩnh, lòng biết ơn và trách nhiệm giữ cho những cánh
            rừng Việt Nam luôn nguyên vẹn cho thế hệ mai sau.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <MagneticButton href="/destinations">
              Khám phá các cung đường
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/#guide" variant="outline">
              Xem cẩm nang Leave No Trace
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
