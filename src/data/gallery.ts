export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Núi cao" | "Rừng già" | "Biển mây" | "Bình minh" | "Đường mòn" | "Cắm trại";
  src: string;
  alt: string;
  credit: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-fansipan-user",
    title: "Dãy Hoàng Liên Sơn từ Fansipan",
    category: "Núi cao",
    src: "/images/user-gal-fansipan.webp",
    alt: "Khung cảnh núi non từ hành trình Fansipan",
    credit: "Bộ sưu tập cá nhân · Fansipan",
    caption: "Những lớp núi trùng điệp nơi nóc nhà Đông Dương.",
  },
  {
    id: "gal-ky-quan-san-user",
    title: "Biển mây Kỳ Quan San",
    category: "Biển mây",
    src: "/images/user-gal-ky-quan-san.webp",
    alt: "Biển mây bồng bềnh trên cung đường Kỳ Quan San",
    credit: "Bộ sưu tập cá nhân · Kỳ Quan San",
    caption: "Khoảnh khắc mây tràn qua các sống núi Bạch Mộc Lương Tử.",
  },
  {
    id: "gal-lao-than-user",
    title: "Bình minh Y Tý — Lảo Thẩn",
    category: "Bình minh",
    src: "/images/user-gal-lao-than.webp",
    alt: "Ánh sáng bình minh trên triền núi Lảo Thẩn",
    credit: "Bộ sưu tập cá nhân · Lảo Thẩn",
    caption: "Ánh nắng sớm chạm vào sườn núi cao vùng Y Tý.",
  },
  {
    id: "gal-bidoup-user",
    title: "Rừng cao nguyên Bidoup – Núi Bà",
    category: "Rừng già",
    src: "/images/user-gal-bidoup.webp",
    alt: "Thảm rừng xanh mát tại Bidoup – Núi Bà",
    credit: "Bộ sưu tập cá nhân · Bidoup – Núi Bà",
    caption: "Không gian tĩnh lặng dưới tán rừng Vườn Quốc gia Bidoup – Núi Bà.",
  },
  {
    id: "gal-ba-den-user",
    title: "Núi Bà Đen nhìn từ triền dốc",
    category: "Đường mòn",
    src: "/images/user-gal-nui-ba-den.webp",
    alt: "Cảnh quan trên cung đường leo Núi Bà Đen",
    credit: "Bộ sưu tập cá nhân · Núi Bà Đen",
    caption: "Những bước chân rèn luyện thể lực trên ngọn núi cao nhất Nam Bộ.",
  },
  {
    id: "gal-chua-chan-user",
    title: "Gió lộng đỉnh Núi Chứa Chan",
    category: "Núi cao",
    src: "/images/user-gal-nui-chua-chan.webp",
    alt: "Khung cảnh trên đỉnh Núi Chứa Chan, Đồng Nai",
    credit: "Bộ sưu tập cá nhân · Núi Chứa Chan",
    caption: "Góc nhìn khoáng đạt từ đỉnh Gia Lào xuống thung lũng Xuân Lộc.",
  },
  {
    id: "gal-forest-nature",
    title: "Bước vào rừng sương",
    category: "Rừng già",
    src: "/images/journey-2-forest.webp",
    alt: "Đường mòn trong rừng núi phủ sương",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Không khí mát lạnh dưới tán rừng là khoảng đệm tự nhiên trước khi lên dốc cao.",
  },
  {
    id: "gal-camping",
    title: "Điểm dừng chân giữa thiên nhiên",
    category: "Cắm trại",
    src: "/images/gallery-camping.webp",
    alt: "Lều cắm trại giữa khung cảnh núi non lúc bình minh",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Trải nghiệm nghỉ đêm gọn gàng, giữ nguyên vẹn mặt đất khi rời đi.",
  },
];
