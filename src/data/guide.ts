export interface GuideTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  points: string[];
}

export interface EquipmentItem {
  id: string;
  category: "Trang phục" | "Trang bị di chuyển" | "An toàn & Sinh tồn" | "Bảo vệ môi trường";
  label: string;
  note: string;
}

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "equipment",
    number: "01",
    title: "Trang bị thiết yếu",
    summary:
      "Ưu tiên gọn nhẹ, chống thấm và phù hợp với nhiệt độ thực tế của khu vực dự định đến.",
    points: [
      "Nguyên tắc mặc 3 lớp: lớp thấm hút mồ hôi, lớp giữ nhiệt và lớp ngoài chống gió/mưa.",
      "Giày trekking có độ bám tốt, đã đi quen chân trước chuyến đi để hạn chế phồng rộp.",
      "Ba lô có đai trợ lực hông giúp phân bổ trọng lượng đều lên khung chậu thay vì dồn vào vai.",
    ],
  },
  {
    id: "physical",
    number: "02",
    title: "Chuẩn bị thể lực",
    summary:
      "Xây dựng sức bền tim mạch và cơ chân đều đặn trước chuyến đi thay vì tập dồn sát ngày.",
    points: [
      "Luyện tập đi bộ nhanh, chạy bộ nhẹ hoặc leo cầu thang để tăng sức bền hệ hô hấp.",
      "Tập bổ trợ cơ đùi, bắp chân và cơ lõi nhằm giữ thăng bằng tốt khi xuống dốc.",
      "Ngủ đủ giấc và bổ sung dinh dưỡng cân bằng trong tuần trước khi khởi hành.",
    ],
  },
  {
    id: "skills",
    number: "03",
    title: "Kỹ năng di chuyển đường núi",
    summary:
      "Đi đúng nhịp thở và kỹ thuật đặt chân giúp tiết kiệm năng lượng đáng kể trên đường dài.",
    points: [
      "Giữ bước chân ngắn và nhịp đều khi lên dốc; tránh sải bước quá dài gây nhanh mỏi.",
      "Sử dụng gậy trekking đúng cách để giảm áp lực lên khớp gối ở những đoạn xuống dốc.",
      "Luôn giữ khoảng cách an toàn với người đi trước, đặc biệt ở các đoạn địa hình đá dốc.",
    ],
  },
  {
    id: "weather",
    number: "04",
    title: "Nhận thức thời tiết",
    summary:
      "Thời tiết vùng núi có thể thay đổi nhanh chóng và khác biệt lớn so với khu vực đồng bằng.",
    points: [
      "Theo dõi dự báo thời tiết từ các nguồn chính thống nhiều ngày trước khi xuất phát.",
      "Chủ động hoãn hoặc thay đổi kế hoạch nếu có cảnh báo mưa lớn, dông lốc hoặc sạt lở.",
      "Luôn mang áo mưa và túi bọc chống nước cho đồ điện tử, quần áo giữ ấm.",
    ],
  },
  {
    id: "safety",
    number: "05",
    title: "An toàn vùng núi",
    summary:
      "Không bao giờ đánh đổi sự an toàn lấy tốc độ hay bức ảnh đẹp.",
    points: [
      "Không đi một mình vào các cung đường rừng núi lạ; ưu tiên đi cùng hướng dẫn viên địa phương.",
      "Thông báo lịch trình dự kiến với người thân hoặc đơn vị quản lý tuyến.",
      "Biết nhận diện dấu hiệu kiệt sức, hạ thân nhiệt hoặc mất nước để xử lý kịp thời.",
    ],
  },
  {
    id: "lnt",
    number: "06",
    title: "Hành xử có trách nhiệm & Leave No Trace",
    summary:
      "Thực hành 7 nguyên tắc Không để lại dấu vết để gìn giữ hệ sinh thái tự nhiên.",
    points: [
      "Mang toàn bộ rác thải (kể cả vỏ trái cây khó phân hủy ở vùng lạnh) ra khỏi rừng.",
      "Đi trên lối mòn có sẵn, không dẫm đạp thảm thực vật non hay tự ý đốt lửa bừa bãi.",
      "Tôn trọng văn hóa cộng đồng bản địa và không làm ồn phá vỡ sự yên tĩnh của thiên nhiên.",
    ],
  },
];

export const EQUIPMENT_CHECKLIST: EquipmentItem[] = [
  {
    id: "shoes",
    category: "Trang bị di chuyển",
    label: "Giày trekking bám đường (đã đi quen chân)",
    note: "Ưu tiên cổ vừa hoặc cao nếu đi địa hình đá gồ ghề.",
  },
  {
    id: "backpack",
    category: "Trang bị di chuyển",
    label: "Ba lô có đai hông & bọc chống mưa",
    note: "Dung tích phù hợp thời lượng chuyến đi.",
  },
  {
    id: "poles",
    category: "Trang bị di chuyển",
    label: "Gậy trekking (1 cặp)",
    note: "Hỗ trợ giữ thăng bằng và giảm tải khớp gối khi xuống dốc.",
  },
  {
    id: "layers",
    category: "Trang phục",
    label: "Áo lớp trong thoáng khí + áo giữ nhiệt + áo khoác gió/mưa",
    note: "Tránh mặc quần áo 100% cotton khi trời ẩm lạnh.",
  },
  {
    id: "socks",
    category: "Trang phục",
    label: "Tất (vớ) chuyên dụng dày dặn & đồ khô dự phòng",
    note: "Bọc kín trong túi chống nước.",
  },
  {
    id: "water",
    category: "An toàn & Sinh tồn",
    label: "Bình nước & gói bù điện giải",
    note: "Bổ sung từng ngụm nhỏ đều đặn dọc đường.",
  },
  {
    id: "headlamp",
    category: "An toàn & Sinh tồn",
    label: "Đèn pin đội đầu + pin dự phòng",
    note: "Thiết yếu khi di chuyển lúc rạng sáng hoặc trời tối sớm.",
  },
  {
    id: "firstaid",
    category: "An toàn & Sinh tồn",
    label: "Bộ sơ cứu cá nhân, còi cứu hộ & chăn nhiệt",
    note: "Gồm băng gạc, dung dịch sát khuẩn và thuốc cá nhân.",
  },
  {
    id: "trashbag",
    category: "Bảo vệ môi trường",
    label: "Túi đựng rác cá nhân (Leave No Trace)",
    note: "Thu gom 100% rác thải mang về điểm tập kết hợp lệ.",
  },
];
