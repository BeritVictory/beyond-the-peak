"use client";

import { useRef, useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DESTINATIONS } from "@/data/destinations";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "Gợi ý cung đường cho người mới",
  "Nguyên tắc mặc đồ 3 lớp",
  "Leave No Trace là gì?",
  "Thông tin Fansipan",
];

function getAssistantReply(query: string): string {
  const q = query.toLowerCase();

  for (const dest of DESTINATIONS) {
    const slugKey = dest.slug.replace(/-/g, " ");
    if (q.includes(dest.name.toLowerCase()) || q.includes(slugKey)) {
      return `${dest.name} (${dest.location}) có độ cao tham khảo ${dest.elevation}. Độ khó: ${dest.difficulty} — ${dest.difficultyNote} Lưu ý an toàn: ${dest.safetyConsiderations[0]}`;
    }
  }

  if (q.includes("mới") || q.includes("bắt đầu") || q.includes("dễ")) {
    return "Nếu mới bắt đầu, bạn có thể rèn luyện với Núi Bà Đen (tùy tuyến đường bộ) hoặc tìm hiểu Lảo Thẩn sau khi đã tập sức bền 2–4 tuần. Luôn đi cùng người dẫn đường có kinh nghiệm.";
  }

  if (q.includes("3 lớp") || q.includes("quần áo") || q.includes("trang phục") || q.includes("giày")) {
    return "Trang phục 3 lớp gồm: lớp trong thoát ẩm (tránh cotton), lớp giữa giữ nhiệt (áo nỉ/lông vũ nhẹ) và lớp ngoài chắn gió mưa. Ngoài ra cần giày bám đường đã đi quen chân và đèn pin đội đầu.";
  }

  if (q.includes("leave no trace") || q.includes("rác") || q.includes("môi trường")) {
    return "Leave No Trace là bộ nguyên tắc bảo vệ thiên nhiên: mang 100% rác thải ra khỏi rừng, đi đúng lối mòn có sẵn, không bẻ cây, không xả thải xuống suối và tôn trọng cộng đồng bản địa.";
  }

  if (q.includes("thời tiết") || q.includes("an toàn") || q.includes("mưa")) {
    return "Thời tiết vùng núi thay đổi rất nhanh. Bạn nên kiểm tra dự báo trước nhiều ngày, chuẩn bị áo mưa/giữ ấm đầy đủ và chủ động hoãn chuyến đi nếu có cảnh báo dông lốc hoặc sạt lở.";
  }

  return "Tôi có thể giải đáp về 10 ngọn núi từ Bắc vào Nam (Pu Si Lung, Lảo Thẩn, Kỳ Quan San, Tả Liên Sơn, Fansipan, Tà Chì Nhù, Bidoup – Núi Bà, Núi Bà Đen, Núi Chứa Chan, Núi Dinh), trang bị 3 lớp, an toàn đường núi và nguyên tắc Leave No Trace. Bạn muốn hỏi chủ đề nào?";
}

export function MountainAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Xin chào! Tôi là Trợ lý BEYOND THE PEAK. Bạn cần tra cứu nhanh về cung đường Việt Nam, trang bị trekking hay nguyên tắc an toàn?",
    },
  ]);
  const reduced = useReducedMotion();

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const uid = nextIdRef.current++;
    const bid = nextIdRef.current++;

    const userMsg: ChatMessage = {
      id: `u-${uid}`,
      role: "user",
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `b-${bid}`,
      role: "bot",
      text: getAssistantReply(trimmed),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 left-5 z-40 sm:left-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Trợ lý thông tin hành trình BEYOND THE PEAK"
            className="mb-3 flex h-[430px] w-[min(90vw,360px)] flex-col border border-mist/30 bg-midnight/95 text-snow shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-mist/20 px-4 py-3">
              <div>
                <p className="font-display text-[11px] uppercase tracking-[0.22em] text-sandstone">
                  MOUNTAIN ASSISTANT
                </p>
                <p className="text-xs font-medium text-snow">
                  Trợ lý cẩm nang trekking
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng trợ lý"
                className="p-1 text-mist hover:text-sandstone"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[88%] p-3 ${
                    m.role === "user"
                      ? "ml-auto bg-sandstone text-midnight font-medium"
                      : "border border-mist/20 bg-forest/70 text-snow/90"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-mist/15 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="border border-mist/25 px-2 py-1 text-[10px] text-snow/80 hover:border-sandstone hover:text-sandstone"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex border-t border-mist/20"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi về cung đường, trang bị..."
                aria-label="Nhập câu hỏi cho trợ lý"
                className="flex-1 bg-transparent px-3 py-2.5 text-xs text-snow placeholder:text-mist focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Gửi câu hỏi"
                className="px-3.5 text-sandstone hover:text-snow"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Đóng trợ lý hành trình" : "Mở trợ lý hành trình"}
        className="inline-flex items-center gap-2 border border-sandstone/70 bg-midnight/90 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-snow backdrop-blur-md transition-colors hover:bg-sandstone hover:text-midnight"
      >
        <MessageSquare className="h-4 w-4 text-sandstone" aria-hidden="true" />
        <span>Trợ lý</span>
      </button>
    </div>
  );
}
