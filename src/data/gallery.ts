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
    id: "gal-1",
    title: "Sống núi lúc rạng đông",
    category: "Núi cao",
    src: "/images/hero-ridge.webp",
    alt: "Sống núi cao chìm trong làn sương sớm",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Khoảnh khắc sương tan dần trên các sống núi cao trước giờ nắng lên.",
  },
  {
    id: "gal-2",
    title: "Rừng sương Tây Bắc",
    category: "Rừng già",
    src: "/images/journey-2-forest.webp",
    alt: "Rừng thông và núi cao trong màn sương mờ",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Không khí ẩm mát dưới tán rừng là khoảng đệm tự nhiên trước khi lên dốc cao.",
  },
  {
    id: "gal-3",
    title: "Biển mây thung lũng",
    category: "Biển mây",
    src: "/images/gallery-clouds.webp",
    alt: "Biển mây trắng xóa bao phủ thung lũng núi",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Hiện tượng mây nghịch nhiệt tạo nên biển mây bồng bềnh dưới chân đỉnh.",
  },
  {
    id: "gal-4",
    title: "Ánh nắng đầu tiên",
    category: "Bình minh",
    src: "/images/journey-4-summit.webp",
    alt: "Bình minh trên đỉnh núi cao vượt khỏi tầng mây",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Ánh sáng đầu ngày chạm xuống tầng mây sau chặng đường leo đêm.",
  },
  {
    id: "gal-5",
    title: "Đường mòn trên cao",
    category: "Đường mòn",
    src: "/images/journey-3-trail.webp",
    alt: "Đường mòn trekking uốn lượn dọc sườn núi",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Từng đoạn dốc nối tiếp nhau rèn luyện nhịp thở và sự kiên trì.",
  },
  {
    id: "gal-6",
    title: "Điểm dừng chân giữa thiên nhiên",
    category: "Cắm trại",
    src: "/images/gallery-camping.webp",
    alt: "Lều cắm trại giữa khung cảnh núi non lúc bình minh",
    credit: "Wikimedia Commons / CC BY-SA",
    caption: "Trải nghiệm nghỉ đêm gọn gàng, giữ nguyên vẹn mặt đất khi rời đi.",
  },
];
