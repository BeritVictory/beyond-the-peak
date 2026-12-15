export type StoryCategory =
  | "Triết lý"
  | "Khởi đầu"
  | "Bản lĩnh"
  | "Khoảnh khắc"
  | "Tĩnh lặng";

export interface StoryArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: StoryCategory;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  /**
   * Cấu trúc các đoạn nội dung giúp bạn dễ dàng chỉnh sửa hoặc thêm bài viết mới.
   */
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
  reflectionQuote: string;
}

export const STORIES: StoryArticle[] = [
  {
    slug: "vi-sao-chung-ta-leo-nui",
    title: "Vì sao chúng ta leo núi?",
    subtitle: "Không phải để chiến thắng thiên nhiên, mà để hiểu mình nhỏ bé đến nhường nào.",
    category: "Triết lý",
    readTime: "4 phút đọc",
    publishedLabel: "Chuyên mục Biên tập",
    excerpt:
      "Giữa nhịp sống đô thị ngập tràn thông báo và áp lực vô hình, những con đường mòn dẫn lên đỉnh núi mang lại một khoảng lặng cần thiết để lắng nghe chính mình.",
    coverImage: "/images/hero-ridge.webp",
    coverAlt: "Sống núi cao trong làn sương sớm",
    sections: [
      {
        paragraphs: [
          "Trong thế giới hiện đại, hầu hết mọi thứ đều được tối ưu để nhanh hơn, tiện lợi hơn và ít tốn sức hơn. Leo núi đi ngược lại toàn bộ logic đó: bạn tự nguyện mang một chiếc ba lô nặng, bước lên những con dốc không có thang máy và đối mặt với cái lạnh hay cơn mưa bất chợt.",
          "Chính sự bất tiện có chủ đích ấy lại giải phóng tâm trí. Khi nhịp thở và bước chân cần sự tập trung tuyệt đối, những lo âu thường nhật tự nhiên lùi lại phía sau.",
        ],
      },
      {
        heading: "Đỉnh núi là điểm hẹn, không phải đích đến duy nhất",
        paragraphs: [
          "Nhiều người bắt đầu tìm đến trekking vì một bức ảnh biển mây hay cột mốc độ cao. Nhưng sau vài chuyến đi, điều đọng lại sâu sắc nhất thường là những giờ phút lặng lẽ dưới tán rừng, tiếng gió qua kẽ lá hay cuộc trò chuyện bên bếp lửa nhỏ lúc chiều muộn.",
          "Chúng ta leo núi để nhắc mình rằng giới hạn thường nằm ở thói quen an toàn, và sự tôn trọng dành cho thiên nhiên luôn phải đi trước mọi tham vọng chinh phục.",
        ],
      },
    ],
    reflectionQuote:
      "Ngọn núi không cần ta chinh phục; chính ta cần hành trình lên núi để tìm lại sự trung thực với bản thân.",
  },
  {
    slug: "buoc-chan-dau-tien",
    title: "Bước chân đầu tiên.",
    subtitle: "Vượt qua sự chần chừ trước khi ba lô kịp chạm vai.",
    category: "Khởi đầu",
    readTime: "3 phút đọc",
    publishedLabel: "Chuyên mục Biên tập",
    excerpt:
      "Khoảng cách khó vượt qua nhất không nằm ở độ cao hàng nghìn mét, mà ở quyết định rời khỏi vùng quen thuộc để bắt đầu chuyến đi đầu tiên.",
    coverImage: "/images/story-boots.webp",
    coverAlt: "Giày trekking trên đường mòn núi đá",
    sections: [
      {
        paragraphs: [
          "Ai cũng từng tự hỏi liệu mình có đủ sức khỏe, có đủ thời gian hay có quá muộn để bắt đầu một chuyến đi bộ đường dài giữa rừng núi. Sự do dự ấy hoàn toàn tự nhiên.",
          "Khởi đầu đúng đắn không phải là chọn ngay một đỉnh núi khắc nghiệt nhất, mà là chuẩn bị nền tảng thể lực vừa sức, tìm hiểu kỹ thông tin tuyến đường và học cách lắng nghe cơ thể.",
        ],
      },
      {
        heading: "Chuẩn bị kỹ lưỡng là tôn trọng hành trình",
        paragraphs: [
          "Một đôi giày vừa vặn, lượng nước hợp lý và kiến thức an toàn cơ bản giúp bước chân đầu tiên trở nên vững vàng hơn. Khi bạn tôn trọng những nguyên tắc nhỏ nhất, thiên nhiên sẽ mở ra những bài học lớn lao.",
        ],
      },
    ],
    reflectionQuote:
      "Mọi hành trình dài đều bắt đầu từ một quyết định bình tĩnh và có chuẩn bị.",
  },
  {
    slug: "vuot-qua-gioi-han-ban-than",
    title: "Vượt qua giới hạn bản thân.",
    subtitle: "Khi đôi chân muốn dừng lại, điều gì giúp bạn bước tiếp thêm một đoạn ngắn?",
    category: "Bản lĩnh",
    readTime: "5 phút đọc",
    publishedLabel: "Chuyên mục Biên tập",
    excerpt:
      "Trên những con dốc kéo dài, thử thách thực sự không chỉ nằm ở cơ bắp mà ở cuộc đối thoại thầm lặng bên trong tâm trí.",
    coverImage: "/images/story-limit.webp",
    coverAlt: "Hành trình vượt qua giới hạn bản thân trên đỉnh núi cao",
    sections: [
      {
        paragraphs: [
          "Có những đoạn đường mà mỗi bước tiến lên đều cảm thấy nặng nề. Gió lạnh, sương mù và cảm giác mỏi cơ khiến câu hỏi 'vì sao mình lại ở đây' trở nên rõ rệt hơn bao giờ hết.",
          "Bí quyết của những người đi đường dài không nằm ở tốc độ, mà ở khả năng chia nhỏ mục tiêu: chỉ tập trung vào mười bước tiếp theo, giữ nhịp thở đều và biết dừng đúng lúc khi cần thiết.",
        ],
      },
      {
        heading: "Biết giới hạn cũng là một dạng bản lĩnh",
        paragraphs: [
          "Vượt qua giới hạn không đồng nghĩa với việc bất chấp rủi ro. Sự trưởng thành trên đường núi là biết phân biệt giữa cảm giác mệt mỏi thông thường và dấu hiệu nguy hiểm để đưa ra quyết định an toàn cho cả bản thân lẫn đồng đội.",
        ],
      },
    ],
    reflectionQuote:
      "Kiên nhẫn từng bước nhỏ đưa ta đi xa hơn bất kỳ sự bốc đồng nào.",
  },
  {
    slug: "binh-minh-tren-dinh-nui",
    title: "Bình minh trên đỉnh núi.",
    subtitle: "Phần thưởng của những giờ bước đi trong bóng tối và sương lạnh.",
    category: "Khoảnh khắc",
    readTime: "3 phút đọc",
    publishedLabel: "Chuyên mục Biên tập",
    excerpt:
      "Khi vệt sáng đầu tiên chạm vào đường chân trời, mọi mệt mỏi của chặng đường đêm dường như tan vào không gian bao la.",
    coverImage: "/images/final-summit.webp",
    coverAlt: "Bình minh rực rỡ trên đỉnh núi cao",
    sections: [
      {
        paragraphs: [
          "Trước khi mặt trời xuất hiện, núi rừng chìm trong bóng tối tĩnh mịch và cái lạnh thấm qua từng lớp áo. Ánh đèn pin đội đầu chỉ soi rõ một khoảng đường ngắn ngay trước mũi giày.",
          "Rồi đường chân trời chuyển dần từ xanh thẫm sang ánh hổ phách. Từng dải núi hiện ra như những lớp sóng bất tận giữa biển mây.",
        ],
      },
      {
        heading: "Khoảnh khắc nhắc nhớ về sự kết nối",
        paragraphs: [
          "Đứng trước bình minh trên cao, con người dễ dàng cảm nhận được nhịp điệu vĩnh hằng của tự nhiên. Không ồn ào, không phô trương, chỉ có ánh sáng, gió và một tâm thế mới mẻ cho ngày phía trước.",
        ],
      },
    ],
    reflectionQuote:
      "Ánh sáng đẹp nhất luôn đến sau những chặng đường bạn kiên trì bước đi trong tĩnh lặng.",
  },
  {
    slug: "thien-nhien-va-su-binh-yen",
    title: "Thiên nhiên và sự bình yên.",
    subtitle: "Học cách rời đi mà không để lại dấu vết nào ngoài những bước chân.",
    category: "Tĩnh lặng",
    readTime: "4 phút đọc",
    publishedLabel: "Chuyên mục Biên tập",
    excerpt:
      "Sự bình yên mà rừng núi trao tặng chỉ thực sự bền vững khi mỗi người bước vào thiên nhiên bằng thái độ khiêm nhường và có trách nhiệm.",
    coverImage: "/images/story-peace.webp",
    coverAlt: "Dòng sông và rừng cây trong sương sớm yên bình",
    sections: [
      {
        paragraphs: [
          "Một khu rừng nguyên sinh hay một triền cỏ cao nguyên mất hàng chục năm để hình thành vẻ đẹp tự nhiên. Chỉ một mảnh rác nhỏ bị bỏ lại hay một cành cây bị bẻ gãy đều làm tổn thương sự cân bằng mong manh ấy.",
          "Tinh thần Leave No Trace (Không để lại dấu vết) không phải là khẩu hiệu xa vời, mà bắt đầu từ những hành động rất cụ thể: mang theo túi đựng rác cá nhân, không xả thải xuống nguồn nước và tôn trọng đời sống hoang dã.",
        ],
      },
      {
        heading: "Giữ lại ký ức, trả lại sự nguyên vẹn",
        paragraphs: [
          "Khi rời núi, thứ duy nhất chúng ta nên mang về là những bức ảnh, những câu chuyện và một phiên bản điềm tĩnh hơn của chính mình. Phần còn lại, hãy để thiên nhiên tiếp tục vận hành theo cách vốn có.",
        ],
      },
    ],
    reflectionQuote:
      "Bảo vệ thiên nhiên không phải là lựa chọn thêm vào, mà là điều kiện để hành trình khám phá còn ý nghĩa.",
  },
];

export function getStoryBySlug(slug: string): StoryArticle | undefined {
  return STORIES.find((s) => s.slug === slug);
}
