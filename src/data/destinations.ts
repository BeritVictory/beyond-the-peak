export interface Destination {
  slug: string;
  name: string;
  englishTag: string;
  location: string;
  region: "Tây Bắc" | "Nam Bộ" | "Nam Trung Bộ – Tây Nguyên";
  elevation: string;
  elevationNote: string;
  difficulty: string;
  difficultyNote: string;
  shortIntro: string;
  editorialOverview: string;
  highlights: string[];
  safetyConsiderations: string[];
  image: string;
  imageAlt: string;
  featuredSpan?: "wide" | "tall" | "standard";
}

export const DESTINATIONS: Destination[] = [
  {
    slug: "fansipan",
    name: "Fansipan",
    englishTag: "THE ROOF OF INDOCHINA",
    location: "Thị xã Sa Pa, tỉnh Lào Cai (Dãy Hoàng Liên Sơn)",
    region: "Tây Bắc",
    elevation: "3.143 m",
    elevationNote: "Đỉnh núi cao nhất Việt Nam và ba nước Đông Dương.",
    difficulty: "Trung bình – Khó",
    difficultyNote:
      "Mức độ thử thách phụ thuộc vào tuyến đường lựa chọn (như Trạm Tôn hoặc Sín Chải – Cát Cát) và điều kiện thời tiết theo mùa.",
    shortIntro:
      "Biểu tượng của dãy Hoàng Liên Sơn, nơi rừng trúc lùn, sương mù và gió núi thử thách sự bền bỉ trong từng nhịp bước.",
    editorialOverview:
      "Hành trình đường bộ lên đỉnh Fansipan đưa người đi qua nhiều tầng sinh thái đặc trưng của vùng núi cao Tây Bắc: từ rừng thảo quả ẩm ướt, rừng đỗ quyên cổ thụ đến những dải trúc lùn sát đỉnh. Càng lên cao, không khí càng loãng và lạnh hơn, khiến mỗi bước chân trở thành bài kiểm tra về nhịp thở và sự kiên nhẫn.",
    highlights: [
      "Hệ sinh thái rừng Hoàng Liên đa dạng với nhiều tầng thảm thực vật thay đổi theo độ cao.",
      "Trải nghiệm sự chuyển giao rõ rệt của nhiệt độ, mây mù và ánh sáng vùng núi cao.",
      "Cung đường kinh điển gắn liền với lịch sử leo núi thể thao tại Việt Nam.",
    ],
    safetyConsiderations: [
      "Thời tiết trên cao có thể chuyển biến nhanh sang mưa lạnh, sương mù dày làm giảm tầm nhìn.",
      "Cần chuẩn bị trang phục giữ ấm nhiều lớp, áo mưa gọn nhẹ và giày có độ bám tốt trên bậc đá ẩm.",
      "Luôn kiểm tra thông tin quản lý tuyến và đi theo nhóm hoặc có người dẫn đường am hiểu địa hình.",
    ],
    image: "/images/dest-fansipan.webp",
    imageAlt: "Toàn cảnh dãy núi Fansipan và biển mây vùng Hoàng Liên Sơn",
    featuredSpan: "wide",
  },
  {
    slug: "ta-chi-nhu",
    name: "Tà Chì Nhù",
    englishTag: "OCEAN OF CLOUDS",
    location: "Xã Xà Hồ, huyện Trạm Tấu, tỉnh Yên Bái",
    region: "Tây Bắc",
    elevation: "2.979 m",
    elevationNote: "Thuộc khối núi Pú Luông, dãy Hoàng Liên Sơn.",
    difficulty: "Trung bình – Khó",
    difficultyNote:
      "Đặc trưng bởi các con dốc dài, ít bóng râm ở khu vực sườn núi cao; đòi hỏi sức bền chân và khả năng điều tiết nhịp thở.",
    shortIntro:
      "Những sườn núi mở rộng hướng ra biển mây Trạm Tấu, nơi gió lùa và không gian khoáng đạt thử thách ý chí người leo núi.",
    editorialOverview:
      "Không giống những cung đường rậm rạp tán rừng, phần lớn chặng cao của Tà Chì Nhù mở ra khoảng trời rộng lớn với cỏ thấp và gió thổi liên tục. Chính sự trống trải ấy tạo nên tầm nhìn bao quát xuống thung lũng mây, đồng thời nhắc nhở người đi về sự nhỏ bé trước thiên nhiên.",
    highlights: [
      "Tầm nhìn thoáng đạt 360 độ tại các sống núi cao và khu vực gần đỉnh.",
      "Cơ hội quan sát biển mây vào sáng sớm khi điều kiện khí hậu thuận lợi.",
      "Trải nghiệm sự tĩnh lặng đặc trưng của vùng núi cao Yên Bái.",
    ],
    safetyConsiderations: [
      "Gió mạnh và nhiệt độ giảm sâu vào ban đêm hoặc sáng sớm tại các điểm hạ trại trên cao.",
      "Sườn núi ít cây che chắn nên cần chống nắng ban ngày và giữ ấm kỹ khi dừng nghỉ.",
      "Nên mang đủ nước uống và điện giải cho các đoạn dốc kéo dài.",
    ],
    image: "/images/gallery-clouds.webp",
    imageAlt: "Biển mây bao phủ các triền núi cao vùng Tây Bắc",
    featuredSpan: "tall",
  },
  {
    slug: "lao-than",
    name: "Lảo Thẩn",
    englishTag: "THE ROOF OF Y TY",
    location: "Xã Y Tý, huyện Bát Xát, tỉnh Lào Cai",
    region: "Tây Bắc",
    elevation: "2.860 m",
    elevationNote: "Được biết đến là một trong những đỉnh núi nổi bật tại vùng Y Tý.",
    difficulty: "Trung bình",
    difficultyNote:
      "Thường phù hợp để làm quen với trekking vùng cao, tuy nhiên độ dốc và cái lạnh ban đêm vẫn cần sự chuẩn bị nghiêm túc.",
    shortIntro:
      "Nóc nhà của vùng cao Y Tý, nổi bật với những triền cỏ cháy và khoảnh khắc bình minh rực rỡ trên nền trời biên giới.",
    editorialOverview:
      "Lảo Thẩn mang vẻ đẹp dung hòa giữa nét hoang sơ của vùng biên viễn Lào Cai và đường nét mềm mại của những triền đồi nối tiếp nhau. Hành trình đi qua rừng thấp rồi mở ra các sống núi thoáng đãng, nơi ánh sáng đầu ngày chạm xuống từng lớp mây.",
    highlights: [
      "Cung đường cân bằng giữa thử thách thể lực và trải nghiệm cảnh quan mở.",
      "Ánh sáng bình minh và hoàng hôn ấn tượng dọc theo các sống núi.",
      "Gần gũi với không gian văn hóa vùng cao Y Tý.",
    ],
    safetyConsiderations: [
      "Khu vực sống núi thường có gió tạt mạnh, cần áo khoác chắn gió tốt.",
      "Nhiệt độ về đêm có thể xuống thấp, đặc biệt vào giai đoạn thu – đông.",
      "Tuân thủ hướng dẫn của địa phương và không tách đoàn khi sương mù xuất hiện.",
    ],
    image: "/images/journey-4-summit.webp",
    imageAlt: "Đỉnh núi cao vươn lên trên biển mây lúc bình minh",
    featuredSpan: "standard",
  },
  {
    slug: "nui-ba-den",
    name: "Núi Bà Đen",
    englishTag: "SOUTHERN SENTINEL",
    location: "Thành phố Tây Ninh, tỉnh Tây Ninh",
    region: "Nam Bộ",
    elevation: "986 m",
    elevationNote: "Ngọn núi cao nhất khu vực Nam Bộ.",
    difficulty: "Cơ bản – Trung bình",
    difficultyNote:
      "Mức độ khó thay đổi đáng kể tùy theo lộ trình leo bộ lựa chọn (như đường Chùa, đường Cột Điện hay các tuyến địa hình đá phức tạp).",
    shortIntro:
      "Ngọn núi đơn độc vươn lên giữa đồng bằng Nam Bộ, nơi những bậc đá và cung đường dốc rèn luyện thể lực trước các chuyến đi dài.",
    editorialOverview:
      "Núi Bà Đen là điểm hẹn quen thuộc của cộng đồng yêu vận động phía Nam. Dù độ cao khiêm tốn hơn các đỉnh phía Bắc, độ dốc liên tục cùng khí hậu nhiệt đới nóng ẩm khiến việc chinh phục bằng đường bộ vẫn đòi hỏi sự chuẩn bị thể lực và nước uống cẩn thận.",
    highlights: [
      "Dễ tiếp cận từ khu vực Đông Nam Bộ cho các buổi rèn luyện cuối tuần.",
      "Tầm nhìn mở rộng xuống toàn cảnh đồng bằng và hồ Dầu Tiếng từ trên cao.",
      "Phù hợp để kiểm tra trang bị, giày leo núi và sức bền cá nhân.",
    ],
    safetyConsiderations: [
      "Đá tự nhiên có thể trơn trượt vào mùa mưa; cần giày bám tốt và gậy hỗ trợ khi xuống dốc.",
      "Khí hậu nắng nóng dễ gây mất nước và chuột rút nếu không bổ sung đủ điện giải.",
      "Tránh các tuyến địa hình hiểm trở nếu không có kinh nghiệm và người dẫn đường chuyên môn.",
    ],
    image: "/images/dest-nui-ba-den.webp",
    imageAlt: "Núi Bà Đen vươn cao giữa đồng bằng Tây Ninh",
    featuredSpan: "standard",
  },
  {
    slug: "bach-moc-luong-tu",
    name: "Bạch Mộc Lương Tử",
    englishTag: "KY QUAN SAN",
    location: "Giáp ranh huyện Bát Xát (Lào Cai) và huyện Phong Thổ (Lai Châu)",
    region: "Tây Bắc",
    elevation: "3.046 m",
    elevationNote: "Còn được gọi là Kỳ Quan San, thuộc top những đỉnh núi cao nhất Việt Nam.",
    difficulty: "Khó",
    difficultyNote:
      "Quãng đường dài, nhiều đoạn sống núi hẹp và vách đá dốc; yêu cầu nền tảng thể lực tốt và kinh nghiệm trekking.",
    shortIntro:
      "Hành trình dài qua rừng già và sống núi đá chênh vênh, nơi sự tập trung và kỷ luật là điều kiện tiên quyết.",
    editorialOverview:
      "Bạch Mộc Lương Tử không dành cho sự vội vã. Từ những tán rừng nguyên sinh phủ rêu xanh đến đoạn đường sống núi đòi hỏi từng bước đặt chân chuẩn xác, cung đường này mang lại cảm giác khám phá sâu sắc và trọn vẹn khi chạm tới cột mốc trên cao.",
    highlights: [
      "Địa hình đa dạng từ rừng rậm nguyên sinh đến sống núi đá cao.",
      "Cảnh quan bình minh ấn tượng từ khu vực lán nghỉ trên cao khi thời tiết quang đãng.",
      "Thử thách toàn diện về sức bền, tâm lý và tinh thần đồng đội.",
    ],
    safetyConsiderations: [
      "Không nên tự ý di chuyển vào ban đêm hoặc khi thời tiết có mưa bão, sương mù dày.",
      "Cần đi cùng người dẫn đường địa phương và phân bổ sức hợp lý qua nhiều ngày.",
      "Trang bị đèn pin đội đầu, áo giữ nhiệt, găng tay bám và bộ sơ cứu cá nhân.",
    ],
    image: "/images/dest-bach-moc.webp",
    imageAlt: "Khối núi cao vùng Tây Bắc ẩn hiện giữa mây trời",
    featuredSpan: "tall",
  },
  {
    slug: "ta-nang-phan-dung",
    name: "Tà Năng – Phan Dũng",
    englishTag: "HIGHLANDS TO COAST",
    location: "Kết nối xã Tà Năng (Đức Trọng, Lâm Đồng) và xã Phan Dũng (Tuy Phong, Bình Thuận)",
    region: "Nam Trung Bộ – Tây Nguyên",
    elevation: "Thay đổi theo địa hình",
    elevationNote:
      "Cung đường băng rừng – đồi cỏ chuyển tiếp từ cao nguyên Lâm Viên xuống vùng duyên hải Bình Thuận.",
    difficulty: "Trung bình",
    difficultyNote:
      "Thử thách nằm ở quãng đường đi bộ dài liên tục, sự chênh lệch nhiệt độ giữa ngày và đêm, cùng địa hình nhiều ngã rẽ.",
    shortIntro:
      "Cung đường chuyển tiếp ngoạn mục từ rừng thông cao nguyên qua những trảng cỏ bất tận hướng về miền duyên hải.",
    editorialOverview:
      "Tà Năng – Phan Dũng hấp dẫn bởi sự biến đổi liên tục của cảnh quan: từ những đồi thông mát mẻ, qua các triền đồi cỏ nối dài bất tận cho đến vùng rừng khô và suối đá phía Phan Dũng. Đây là hành trình của sự kiên nhẫn, nhịp bước đều đặn và tinh thần tôn trọng thiên nhiên.",
    highlights: [
      "Cảnh quan đồi cỏ trập trùng thay đổi sắc thái rõ rệt giữa mùa khô và mùa mưa.",
      "Sự chuyển giao sinh thái thú vị giữa cao nguyên và vùng duyên hải Nam Trung Bộ.",
      "Không gian cắm trại ngoài trời rộng mở dưới bầu trời đêm ít ánh sáng nhân tạo.",
    ],
    safetyConsiderations: [
      "Rất dễ lạc hướng tại các ngã ba đồi cỏ nếu không có người dẫn đường giàu kinh nghiệm.",
      "Mùa mưa suối có thể dâng nhanh và trơn trượt; mùa khô nắng gắt dễ gây kiệt sức.",
      "Tuyệt đối tuân thủ nguyên tắc Leave No Trace, mang toàn bộ rác thải ra khỏi rừng.",
    ],
    image: "/images/dest-ta-nang.webp",
    imageAlt: "Những triền đồi cỏ và núi cao vùng cao nguyên Lâm Đồng",
    featuredSpan: "wide",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((item) => item.slug === slug);
}
