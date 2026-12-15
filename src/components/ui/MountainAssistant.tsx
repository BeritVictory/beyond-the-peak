"use client";

import { useEffect, useRef, useState } from "react";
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

function getAssistantReply(query: string, turnCount: number): string {
  const q = query.trim().toLowerCase();

  // 1. Tra cứu trực tiếp 10 ngọn núi
  for (const dest of DESTINATIONS) {
    const slugKey = dest.slug.replace(/-/g, " ");
    if (
      q.includes(dest.name.toLowerCase()) ||
      q.includes(slugKey) ||
      (dest.slug === "ky-quan-san" && q.includes("bạch mộc")) ||
      (dest.slug === "nui-chua-chan" && q.includes("gia lào")) ||
      (dest.slug === "ta-lien-son" && q.includes("cổ trâu"))
    ) {
      return `${dest.name} (${dest.location}) có độ cao tham khảo ${dest.elevation}. Độ khó: ${dest.difficulty} — ${dest.difficultyNote} Lưu ý an toàn: ${dest.safetyConsiderations[0]}`;
    }
  }

  // 2. Lời chào & giao tiếp tự nhiên
  if (/^(xin\s*)?(chào|hello|hi|hey|alo)\b/.test(q)) {
    return "Chào bạn! Rất vui được đồng hành cùng bạn trên BEYOND THE PEAK. Bạn đang quan tâm đến đỉnh núi nào ở Việt Nam hay cần tư vấn chuẩn bị trang bị, thể lực cho chuyến đi sắp tới?";
  }

  if (q.includes("cảm ơn") || q.includes("thanks") || q.includes("thank you")) {
    return "Không có gì đâu! Chúc bạn có những bước chân vững vàng và thật nhiều trải nghiệm đáng nhớ giữa thiên nhiên. Nếu cần tra cứu thêm gì cứ nhắn mình nhé.";
  }

  if (q.includes("bạn là ai") || q.includes("ai tạo") || q.includes("developer") || q.includes("nhóm")) {
    return "Mình là Trợ lý cẩm nang của dự án BEYOND THE PEAK (Sản phẩm cuối khóa - Chuyên đề Công nghệ số, thực hiện bởi Lý Minh Thắng, Nguyễn Văn Minh và Đặng Văn Tú). Mình có thể hỗ trợ tra cứu 10 đỉnh núi trekking Việt Nam, kỹ năng an toàn và Leave No Trace.";
  }

  // 3. Gợi ý theo vùng miền / độ khó
  if (q.includes("miền nam") || q.includes("đông nam bộ") || q.includes("gần sài gòn") || q.includes("tp.hcm")) {
    return "Ở khu vực phía Nam, bạn có thể tham khảo Núi Dinh (~504 m, phù hợp người mới), Núi Chứa Chan (837 m, Đồng Nai) hoặc Núi Bà Đen (986 m, Tây Ninh). Xa hơn chút ở Tây Nguyên có Bidoup – Núi Bà (2.287 m, Lâm Đồng).";
  }

  if (q.includes("miền bắc") || q.includes("tây bắc") || q.includes("lào cai") || q.includes("lai châu") || q.includes("yên bái")) {
    return "Các đỉnh nổi bật ở Tây Bắc trong danh sách gồm: Pu Si Lung (3.083 m), Lảo Thẩn (2.860 m), Kỳ Quan San (3.046 m), Tả Liên Sơn (2.996 m), Fansipan (3.143 m) và Tà Chì Nhù (2.979 m).";
  }

  if (q.includes("mới") || q.includes("bắt đầu") || q.includes("dễ") || q.includes("nên đi đâu")) {
    return "Nếu mới bắt đầu, bạn nên khởi động với Núi Dinh (~504 m) hoặc Núi Chứa Chan (837 m) để làm quen nhịp thở, sau đó thử sức với Lảo Thẩn (2.860 m). Luôn đi theo nhóm hoặc có người dẫn đường bản địa.";
  }

  // 4. Trang bị, thể lực, ăn uống, cắm trại
  if (q.includes("3 lớp") || q.includes("quần áo") || q.includes("trang phục") || q.includes("giày") || q.includes("ba lô")) {
    return "Trang phục 3 lớp gồm: lớp trong thoát ẩm (tránh 100% cotton), lớp giữa giữ nhiệt (áo nỉ/lông vũ nhẹ) và lớp ngoài chắn gió mưa. Đừng quên giày trekking bám đường đã đi quen chân, gậy leo núi và đèn pin đội đầu.";
  }

  if (q.includes("thể lực") || q.includes("tập") || q.includes("chuẩn bị")) {
    return "Bạn nên tập đều 2–4 tuần trước chuyến đi: đi bộ nhanh, leo cầu thang hoặc chạy nhẹ để tăng sức bền tim mạch, kết hợp squat/lunge để bảo vệ khớp gối khi xuống dốc.";
  }

  if (q.includes("nước") || q.includes("ăn") || q.includes("điện giải")) {
    return "Khi leo núi nên uống từng ngụm nhỏ đều đặn, bổ sung gói điện giải để tránh chuột rút và mang đồ ăn nhẹ giàu năng lượng (hạt, thanh năng lượng, trái cây khô). Nhớ mang toàn bộ vỏ bao bì xuống núi nhé!";
  }

  if (q.includes("leave no trace") || q.includes("rác") || q.includes("môi trường")) {
    return "Leave No Trace (Không để lại dấu vết) nghĩa là: mang 100% rác thải cá nhân ra khỏi rừng, đi đúng lối mòn có sẵn, không bẻ cây hay xả thải xuống suối và tôn trọng đời sống cộng đồng bản địa.";
  }

  if (q.includes("thời tiết") || q.includes("an toàn") || q.includes("mưa") || q.includes("lạnh")) {
    return "Thời tiết vùng núi thay đổi rất nhanh. Bạn cần xem dự báo trước nhiều ngày, chuẩn bị túi chống nước cho đồ giữ ấm và chủ động hoãn chuyến đi nếu có cảnh báo mưa lớn, dông lốc hoặc sạt lở.";
  }

  // 5. Xử lý thông minh, tự nhiên khi người dùng hỏi câu ngoài chủ đề
  const offTopicResponses = [
    `Câu hỏi "${query.trim()}" nằm ngoài phạm vi dữ liệu leo núi của mình, nhưng mình rất sẵn lòng hỗ trợ bạn về hành trình khám phá thiên nhiên! Bạn có muốn mình gợi ý một đỉnh núi phù hợp thể lực hoặc kiểm tra danh sách đồ cần mang không?`,
    `Mình chuyên về cẩm nang trekking và 10 đỉnh núi tại Việt Nam nên chưa thể trả lời chính xác về "${query.trim()}". Thay vào đó, bạn thử hỏi mình về Fansipan, Tà Liên Sơn, cách mặc đồ 3 lớp hay mẹo giữ sức khi leo dốc nhé!`,
    `Nghe thú vị đấy, dù "${query.trim()}" không thuộc chuyên môn leo núi của BEYOND THE PEAK. Nếu bạn đang tìm cảm hứng bước ra khỏi phố thị, hãy thử hỏi: "Mới leo núi nên đi đâu?" hoặc "Chuẩn bị thể lực thế nào?".`,
  ];

  return offTopicResponses[turnCount % offTopicResponses.length];
}

export function MountainAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Xin chào! Tôi là Trợ lý BEYOND THE PEAK. Bạn cần tra cứu nhanh về cung đường Việt Nam, trang bị trekking hay nguyên tắc an toàn?",
    },
  ]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    });
  }, [messages, open, reduced]);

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
      text: getAssistantReply(trimmed, uid),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-40 sm:bottom-6 sm:left-6">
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
              <div ref={messagesEndRef} />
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
                className="flex-1 bg-transparent px-3 py-2.5 text-base text-snow placeholder:text-mist focus:outline-none sm:text-xs"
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
