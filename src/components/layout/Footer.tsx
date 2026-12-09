import Link from "next/link";
import { MountainWordmark } from "./MountainWordmark";

export function Footer() {
  return (
    <footer className="border-t border-mist/20 bg-midnight text-snow">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <MountainWordmark />
            <p className="max-w-md text-sm leading-relaxed text-mist">
              Vượt giới hạn. Chạm tự do. Một dự án truyền thông số về hành trình
              leo núi, kết nối với thiên nhiên Việt Nam và thực hành du lịch có
              trách nhiệm theo nguyên tắc Leave No Trace.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-sandstone">
              Điều hướng
            </h2>
            <ul className="space-y-2.5 text-sm text-snow/80">
              <li>
                <Link href="/#journey" className="hover:text-sandstone">
                  Hành trình (The Journey)
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-sandstone">
                  Khám phá Việt Nam
                </Link>
              </li>
              <li>
                <Link href="/#guide" className="hover:text-sandstone">
                  Cẩm nang &amp; An toàn
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-sandstone">
                  Câu chuyện từ đỉnh cao
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-sandstone">
                  Hỏi đáp &amp; Tư vấn
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-sandstone">
              Cam kết thiên nhiên
            </h2>
            <p className="text-sm leading-relaxed text-mist">
              Mọi thông tin độ cao, bản đồ minh họa và chỉ số hành trình trên
              website mang tính chất kể chuyện truyền cảm hứng, không thay thế
              thiết bị định vị GPS, dự báo thời tiết hoặc hướng dẫn viên bản
              địa chuyên nghiệp.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-mist/15 pt-8 text-xs text-snow/80 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <p>© 2026 BEYOND THE PEAK — Chinh phục giới hạn.</p>
            <span className="hidden text-snow/40 sm:inline">|</span>
            <p>Developer: Lý Minh Thắng, Nguyễn Văn Minh, Đặng Văn Tú</p>
          </div>
          <p>Sản phẩm cuối khóa - Chuyên đề Công nghệ số</p>
        </div>
      </div>
    </footer>
  );
}
