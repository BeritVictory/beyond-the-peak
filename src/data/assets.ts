/**
 * Hệ thống quản lý tài nguyên tập trung (Asset Replacement System).
 * Để thay thế bằng ảnh hoặc video leo núi cá nhân của bạn:
 * 1. Đặt tệp mới (.webp, .avif, .jpg hoặc .mp4) vào thư mục `public/images/` (hoặc `public/videos/`).
 * 2. Cập nhật đường dẫn tương ứng trong đối tượng `MEDIA_ASSETS` bên dưới.
 * 3. Cập nhật thông tin bản quyền trong `ASSET_CREDITS.md`.
 */
export const MEDIA_ASSETS = {
  hero: {
    image: "/images/hero-ridge.webp",
    /** Tuỳ chọn: thêm đường dẫn video MP4 cá nhân nếu muốn phát nền Hero */
    video: null as string | null,
    alt: "Sống núi cao trong làn sương sớm lúc bình minh",
  },
  journey: [
    {
      step: "01",
      title: "Rời xa thành phố.",
      englishTag: "LEAVE THE NOISE",
      description:
        "Đóng lại nhịp sống vội vã, ánh đèn đô thị và những thông báo không ngừng nghỉ để bước ra khỏi vùng quen thuộc.",
      image: "/images/journey-1-city.webp",
      alt: "Đô thị lúc hoàng hôn trước khi bắt đầu hành trình lên núi",
    },
    {
      step: "02",
      title: "Bước vào thiên nhiên.",
      englishTag: "ENTER THE WILD",
      description:
        "Không khí mát lạnh dưới tán rừng thay thế tiếng còi xe. Mọi giác quan dần chậm lại để lắng nghe tiếng gió và lá.",
      image: "/images/journey-2-forest.webp",
      alt: "Rừng núi yên tĩnh phủ sương sớm",
    },
    {
      step: "03",
      title: "Vượt qua thử thách.",
      englishTag: "EMBRACE THE CLIMB",
      description:
        "Những con dốc nối tiếp thử thách nhịp thở và đôi chân. Giới hạn không biến mất, nhưng bạn học cách bước qua từng đoạn ngắn.",
      image: "/images/journey-3-trail.webp",
      alt: "Đường mòn trekking dốc trên triền núi",
    },
    {
      step: "04",
      title: "Chạm đến đỉnh cao.",
      englishTag: "REACH THE SUMMIT",
      description:
        "Khoảnh khắc vượt qua tầng mây, nơi mọi mệt mỏi tan vào đường chân trời rộng mở trước mắt.",
      image: "/images/journey-4-summit.webp",
      alt: "Đỉnh núi cao vươn trên biển mây",
    },
    {
      step: "05",
      title: "Tìm lại chính mình.",
      englishTag: "FIND CLARITY",
      description:
        "Trên cao không có tiếng ồn. Chỉ còn sự tĩnh lặng giúp bạn nhìn rõ điều thực sự quan trọng với bản thân.",
      image: "/images/journey-5-peace.webp",
      alt: "Khung cảnh núi non tĩnh lặng lúc bình minh",
    },
  ],
  finalSummit: {
    image: "/images/final-summit.webp",
    alt: "Toàn cảnh đỉnh núi đón ánh bình minh trên tầng mây",
  },
} as const;
