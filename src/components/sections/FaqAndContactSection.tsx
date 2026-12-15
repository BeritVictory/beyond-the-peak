"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2, Send } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DESTINATIONS } from "@/data/destinations";

const FAQ_ITEMS = [
  {
    q: "Người mới bắt đầu chưa từng leo núi nên chọn cung đường nào?",
    a: "Bạn nên bắt đầu với những cung đường cự ly vừa phải như Núi Bà Đen (tùy tuyến đường bộ phù hợp thể lực) hoặc làm quen với Lảo Thẩn sau khi đã rèn luyện thể lực cơ bản. Quan trọng nhất là đi cùng nhóm hoặc người dẫn đường có kinh nghiệm.",
  },
  {
    q: "Nguyên tắc mặc trang phục 3 lớp khi trekking vùng núi cao là gì?",
    a: "Gồm: (1) Lớp trong thoát ẩm giúp mồ hôi không thấm ngược gây lạnh; (2) Lớp giữa giữ nhiệt (áo nỉ hoặc lông vũ nhẹ); (3) Lớp ngoài chắn gió và chống mưa. Tránh mặc đồ 100% cotton khi đi rừng ẩm lạnh.",
  },
  {
    q: "Website này có cung cấp dữ liệu GPS hay bản đồ dẫn đường thực tế không?",
    a: "Không. Các chỉ số độ cao, thanh tiến trình Scroll to Summit và sơ đồ địa hình trên website là minh họa kể chuyện trực quan, không thay thế thiết bị GPS, bản đồ địa hình chuyên dụng hoặc hướng dẫn viên bản địa.",
  },
  {
    q: "Nguyên tắc Leave No Trace (Không để lại dấu vết) gồm những điều cốt lõi nào?",
    a: "Thu gom 100% rác thải cá nhân mang ra khỏi rừng, đi đúng lối mòn có sẵn, không bẻ cành hay làm xáo trộn hệ sinh thái, hạn chế đốt lửa bừa bãi và tôn trọng văn hóa cộng đồng địa phương.",
  },
  {
    q: "Tôi nên chuẩn bị thể lực trước chuyến đi bao lâu?",
    a: "Tùy độ khó cung đường, bạn nên duy trì vận động đều đặn tối thiểu 2–4 tuần trước chuyến đi với các bài tập đi bộ nhanh, leo cầu thang, chạy nhẹ và tập bổ trợ cơ đùi – bắp chân.",
  },
];

export function FaqAndContactSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState(DESTINATIONS[0]?.slug ?? "fansipan");
  const [level, setLevel] = useState("Mới bắt đầu");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const reduced = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Vui lòng nhập họ tên và địa chỉ email hợp lệ.");
      return;
    }
    setError("");
    try {
      const existing = JSON.parse(
        localStorage.getItem("btp-inquiries-v1") ?? "[]"
      );
      const next = [
        ...existing,
        {
          name: name.trim(),
          email: email.trim(),
          destination,
          level,
          message: message.trim(),
          createdAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem("btp-inquiries-v1", JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-mist/15 bg-forest py-24 text-snow sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 space-y-3">
          <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
            FAQ &amp; EXPLORATION FORM
          </p>
          <h2
            id="faq-heading"
            className="text-3xl font-semibold tracking-tight text-snow sm:text-5xl"
          >
            Giải đáp &amp; Đăng ký nhận cẩm nang
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-sandstone">
              Câu hỏi thường gặp
            </h3>
            <div className="divide-y divide-mist/20 border-y border-mist/20">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-base font-medium text-snow transition-colors hover:text-sandstone sm:text-lg"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-sandstone transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            reduced
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm leading-relaxed text-snow/80">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Exploration Pledge / Inquiry Form */}
          <div className="lg:col-span-6 border border-mist/20 bg-midnight/85 p-6 sm:p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-sandstone">
              Biểu mẫu lập kế hoạch hành trình
            </h3>
            <p className="mt-2 text-sm text-mist">
              Ghi nhận mục tiêu khám phá và câu hỏi chuẩn bị của bạn (dữ liệu
              được lưu cục bộ trên trình duyệt phục vụ trải nghiệm dự án).
            </p>

            {submitted ? (
              <div className="mt-8 space-y-4 border border-sandstone/40 bg-forest/50 p-6">
                <div className="flex items-center gap-3 text-sandstone">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <p className="text-base font-semibold text-snow">
                    Đã ghi nhận kế hoạch hành trình của {name}!
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-snow/80">
                  Cung đường quan tâm:{" "}
                  <span className="text-sandstone font-medium">
                    {DESTINATIONS.find((d) => d.slug === destination)?.name ??
                      destination}
                  </span>{" "}
                  · Kinh nghiệm: {level}. Hãy nhớ kiểm tra lại danh sách trang
                  bị và thời tiết thực tế trước khi xuất phát.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="border border-mist/35 px-4 py-2 text-xs uppercase tracking-[0.18em] text-snow hover:border-sandstone hover:text-sandstone"
                >
                  Gửi biểu mẫu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-snow/80">
                      Họ và tên *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="w-full border border-mist/30 bg-forest/50 px-3.5 py-2.5 text-base text-snow placeholder:text-mist/60 focus:border-sandstone focus:outline-none sm:text-sm"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-snow/80">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ten@example.com"
                      className="w-full border border-mist/30 bg-forest/50 px-3.5 py-2.5 text-base text-snow placeholder:text-mist/60 focus:border-sandstone focus:outline-none sm:text-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-snow/80">
                      Cung đường quan tâm
                    </span>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full border border-mist/30 bg-forest px-3.5 py-2.5 text-base text-snow focus:border-sandstone focus:outline-none sm:text-sm"
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name} ({d.elevation})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-snow/80">
                      Kinh nghiệm hiện tại
                    </span>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full border border-mist/30 bg-forest px-3.5 py-2.5 text-base text-snow focus:border-sandstone focus:outline-none sm:text-sm"
                    >
                      <option value="Mới bắt đầu">Mới bắt đầu</option>
                      <option value="Đã đi 1–3 cung ngắn">
                        Đã đi 1–3 cung ngắn
                      </option>
                      <option value="Có kinh nghiệm vùng cao">
                        Có kinh nghiệm vùng cao
                      </option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-snow/80">
                    Ghi chú / Câu hỏi chuẩn bị
                  </span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ví dụ: Cần lưu ý gì về trang bị giữ ấm khi đi Lảo Thẩn?"
                    className="w-full border border-mist/30 bg-forest/50 px-3.5 py-2.5 text-base text-snow placeholder:text-mist/60 focus:border-sandstone focus:outline-none sm:text-sm"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs text-sandstone">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-sandstone px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-midnight transition-colors hover:bg-snow"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Lưu kế hoạch hành trình
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
