export interface Destination {
  slug: string;
  orderNumber: string;
  name: string;
  englishTag: string;
  location: string;
  region: "Tây Bắc" | "Tây Nguyên" | "Đông Nam Bộ";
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
}

/**
 * Danh sách 10 ngọn núi được sắp xếp theo thứ tự địa lý từ Bắc vào Nam.
 */
export const DESTINATIONS: Destination[] = [
  {
    slug: "pu-si-lung",
    orderNumber: "01",
    name: "Pu Si Lung",
    englishTag: "NORTHERN FRONTIER",
    location: "Xã Pa Vệ Sử, huyện Mường Tè, tỉnh Lai Châu",
    region: "Tây Bắc",
    elevation: "3.083 m",
    elevationNote: "Một trong những đỉnh núi cao và xa xôi bậc nhất vùng biên giới cực Tây Bắc.",
    difficulty: "Rất khó",
    difficultyNote:
      "Hành trình dài ngày qua rừng sâu và địa hình phức tạp; đòi hỏi thể lực bền bỉ, kinh nghiệm trekking và chuẩn bị kỹ lưỡng.",
    shortIntro:
      "Đỉnh núi vùng biên viễn Lai Châu với hành trình dài qua rừng nguyên sinh, suối đá và những triền núi hoang sơ ít dấu chân.",
    editorialOverview:
      "Nằm ở khu vực biên giới huyện Mường Tè, Pu Si Lung nổi tiếng bởi quãng đường tiếp cận dài và sự tĩnh lặng gần như nguyên vẹn của đại ngàn Tây Bắc. Đây không phải chuyến đi ngắn ngày mà là hành trình đòi hỏi sự kiên nhẫn, kỷ luật và phối hợp chặt chẽ cùng người dẫn đường địa phương.",
    highlights: [
      "Không gian rừng núi nguyên sơ bậc nhất khu vực Tây Bắc.",
      "Trải nghiệm trekking dài ngày rèn luyện sức bền và tính kỷ luật cao.",
      "Cảnh quan chuyển tiếp đa dạng từ thung lũng suối lên rừng già vùng cao.",
    ],
    safetyConsiderations: [
      "Khu vực biên giới có quy định quản lý riêng; cần tìm hiểu và tuân thủ đầy đủ thủ tục tại địa phương.",
      "Độ dài cung đường lớn, dễ kiệt sức nếu không chuẩn bị thể lực và dinh dưỡng dài ngày.",
      "Bắt buộc đi cùng người dẫn đường bản địa và kiểm tra dự báo thời tiết trước nhiều ngày.",
    ],
    image: "/images/dest-pu-si-lung.webp",
    imageAlt: "Cảnh quan núi rừng vùng cao Lai Châu trên hành trình Pu Si Lung",
  },
  {
    slug: "lao-than",
    orderNumber: "02",
    name: "Lảo Thẩn",
    englishTag: "THE ROOF OF Y TY",
    location: "Xã Y Tý, huyện Bát Xát, tỉnh Lào Cai",
    region: "Tây Bắc",
    elevation: "2.860 m",
    elevationNote: "Được biết đến là nóc nhà của vùng cao Y Tý.",
    difficulty: "Trung bình",
    difficultyNote:
      "Thường phù hợp để làm quen với trekking vùng cao, tuy nhiên độ dốc và cái lạnh ban đêm vẫn cần sự chuẩn bị nghiêm túc.",
    shortIntro:
      "Nóc nhà của vùng cao Y Tý, nổi bật với những triền cỏ thoáng đãng và khoảnh khắc bình minh rực rỡ trên nền trời biên giới.",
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
    image: "/images/dest-lao-than.webp",
    imageAlt: "Khung cảnh núi Lảo Thẩn trong biển mây vùng cao Y Tý",
  },
  {
    slug: "ky-quan-san",
    orderNumber: "03",
    name: "Kỳ Quan San",
    englishTag: "BACH MOC LUONG TU",
    location: "Giáp ranh huyện Bát Xát (Lào Cai) và huyện Phong Thổ (Lai Châu)",
    region: "Tây Bắc",
    elevation: "3.046 m",
    elevationNote: "Còn được gọi là Bạch Mộc Lương Tử, thuộc nhóm những đỉnh núi cao nhất Việt Nam.",
    difficulty: "Khó",
    difficultyNote:
      "Quãng đường dài, nhiều đoạn sống núi hẹp và vách đá dốc; yêu cầu nền tảng thể lực tốt và kinh nghiệm trekking.",
    shortIntro:
      "Hành trình dài qua rừng già và sống núi đá chênh vênh, nơi sự tập trung và kỷ luật là điều kiện tiên quyết.",
    editorialOverview:
      "Kỳ Quan San (Bạch Mộc Lương Tử) không dành cho sự vội vã. Từ những tán rừng nguyên sinh phủ rêu xanh đến đoạn đường sống núi đòi hỏi từng bước đặt chân chuẩn xác, cung đường này mang lại cảm giác khám phá sâu sắc và trọn vẹn khi chạm tới đỉnh cao.",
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
    image: "/images/dest-ky-quan-san.webp",
    imageAlt: "Sống núi Kỳ Quan San – Bạch Mộc Lương Tử giữa biển mây",
  },
  {
    slug: "ta-lien-son",
    orderNumber: "04",
    name: "Tả Liên Sơn",
    englishTag: "ANCIENT MOSS FOREST",
    location: "Huyện Tam Đường, tỉnh Lai Châu",
    region: "Tây Bắc",
    elevation: "2.996 m",
    elevationNote: "Còn được gọi là núi Cổ Trâu, nổi tiếng với rừng cổ thụ phủ rêu.",
    difficulty: "Trung bình – Khó",
    difficultyNote:
      "Nhiều đoạn dốc đứng xuyên rừng rậm và rễ cây ẩm ướt; cần sự dẻo dai và giày bám tốt.",
    shortIntro:
      "Khu rừng cổ tích phủ đầy rêu xanh, dương xỉ và những tán cây cổ thụ cao vút thuộc dãy Hoàng Liên Sơn.",
    editorialOverview:
      "Tả Liên Sơn tạo ấn tượng mạnh bởi thảm thực vật rừng nguyên sinh dày đặc. Dọc đường lên đỉnh, ánh nắng xuyên qua tán lá cổ thụ phủ rêu phong tạo nên không gian tĩnh lặng, tách biệt hoàn toàn khỏi nhịp sống thường nhật.",
    highlights: [
      "Rừng cổ thụ phủ rêu xanh và thảm thực vật phong phú theo độ cao.",
      "Không khí mát mẻ, giàu độ ẩm đặc trưng của rừng già Lai Châu.",
      "Cảnh quan sắc lá chuyển màu vào giai đoạn cuối thu ở một số khu vực rừng.",
    ],
    safetyConsiderations: [
      "Đường rừng nhiều rễ cây và lá mục dễ trơn trượt khi có sương hoặc mưa.",
      "Rừng rậm dễ mất phương hướng nếu tách đoàn; luôn đi cùng người dẫn đường.",
      "Chuẩn bị thuốc chống côn trùng, vắt rừng và áo giữ nhiệt cho ban đêm.",
    ],
    image: "/images/dest-ta-lien-son.webp",
    imageAlt: "Rừng núi vùng cao Hoàng Liên Sơn trên cung đường Tả Liên Sơn",
  },
  {
    slug: "fansipan",
    orderNumber: "05",
    name: "Fansipan",
    englishTag: "THE ROOF OF INDOCHINA",
    location: "Thị xã Sa Pa, tỉnh Lào Cai (Dãy Hoàng Liên Sơn)",
    region: "Tây Bắc",
    elevation: "3.143 m",
    elevationNote: "Đỉnh núi cao nhất Việt Nam và ba nước Đông Dương.",
    difficulty: "Trung bình – Khó",
    difficultyNote:
      "Mức độ thử thách phụ thuộc vào tuyến đường bộ lựa chọn (như Trạm Tôn hoặc Sín Chải – Cát Cát) và điều kiện thời tiết theo mùa.",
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
    imageAlt: "Toàn cảnh đỉnh núi Fansipan và dãy Hoàng Liên Sơn",
  },
  {
    slug: "ta-chi-nhu",
    orderNumber: "06",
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
    image: "/images/dest-ta-chi-nhu.webp",
    imageAlt: "Cung đường núi vùng cao Trạm Tấu hướng lên Tà Chì Nhù",
  },
  {
    slug: "bidoup-nui-ba",
    orderNumber: "07",
    name: "Bidoup – Núi Bà",
    englishTag: "ROOF OF LAM VIEN",
    location: "Huyện Lạc Dương, tỉnh Lâm Đồng (Vườn Quốc gia Bidoup – Núi Bà)",
    region: "Tây Nguyên",
    elevation: "2.287 m",
    elevationNote: "Đỉnh Bidoup là một trong những đỉnh cao tiêu biểu của cao nguyên Lâm Viên.",
    difficulty: "Trung bình",
    difficultyNote:
      "Địa hình băng rừng thông, rừng lá rộng và vượt suối; đòi hỏi sức bền ổn định và tuân thủ nội quy Vườn Quốc gia.",
    shortIntro:
      "Hành trình xuyên qua Vườn Quốc gia Bidoup – Núi Bà với rừng thông ba lá, rừng rêu cổ thụ và không khí mát lành vùng cao nguyên.",
    editorialOverview:
      "Nằm trên cao nguyên Lâm Viên, Bidoup – Núi Bà mang sắc thái rất khác biệt so với các đỉnh núi phía Bắc: những đồi thông thoai thoải chuyển dần sang rừng hỗn giao lá rộng ẩm mát và những cây pơ mu cổ thụ trăm tuổi.",
    highlights: [
      "Hệ sinh thái đa dạng sinh học cao thuộc Vườn Quốc gia Bidoup – Núi Bà.",
      "Sự chuyển tiếp mượt mà giữa rừng thông cao nguyên và rừng rậm thường xanh.",
      "Khí hậu ôn hòa nhưng có sự chênh lệch nhiệt độ rõ giữa ngày và đêm.",
    ],
    safetyConsiderations: [
      "Tuân thủ nghiêm ngặt quy định của Ban Quản lý Vườn Quốc gia và đi theo tuyến được phép.",
      "Chuẩn bị giày chống trơn và đồ giữ ấm vì rừng cao nguyên thường có sương mù và lạnh về đêm.",
      "Tuyệt đối không xả rác, không hái lan rừng hay tác động đến hệ thực vật bản địa.",
    ],
    image: "/images/dest-bidoup.webp",
    imageAlt: "Rừng núi cao nguyên tại Vườn Quốc gia Bidoup – Núi Bà",
  },
  {
    slug: "nui-ba-den",
    orderNumber: "08",
    name: "Núi Bà Đen",
    englishTag: "SOUTHERN SENTINEL",
    location: "Thành phố Tây Ninh, tỉnh Tây Ninh",
    region: "Đông Nam Bộ",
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
    imageAlt: "Núi Bà Đen Tây Ninh nhìn từ đường leo núi",
  },
  {
    slug: "nui-chua-chan",
    orderNumber: "09",
    name: "Núi Chứa Chan",
    englishTag: "GIA LAO PEAK",
    location: "Huyện Xuân Lộc, tỉnh Đồng Nai",
    region: "Đông Nam Bộ",
    elevation: "837 m",
    elevationNote: "Ngọn núi cao thứ hai khu vực Nam Bộ, thường gọi là núi Gia Lào.",
    difficulty: "Cơ bản – Trung bình",
    difficultyNote:
      "Phù hợp cho người mới rèn luyện thể lực cuối tuần theo tuyến đường cột điện hoặc đường chùa, nhưng vẫn có nhiều dốc đá.",
    shortIntro:
      "Ngọn núi quen thuộc của miền Đông Nam Bộ với những triền cỏ lau, bậc đá và gió lộng nhìn xuống thung lũng Xuân Lộc.",
    editorialOverview:
      "Núi Chứa Chan mang đến trải nghiệm leo núi gần gũi cho những ai sinh sống tại khu vực phía Nam. Hành trình đi qua rừng cây thấp, các đoạn đá dốc và trảng cỏ mở, rất thích hợp để làm quen với nhịp thở leo dốc và kiểm tra trang bị cơ bản.",
    highlights: [
      "Khoảng cách di chuyển thuận tiện cho chuyến đi trong ngày hoặc qua đêm ngắn.",
      "Khung cảnh bình minh và thung lũng Xuân Lộc thoáng đạt từ khu vực đỉnh.",
      "Môi trường thực hành tốt cho người mới trước khi bước vào các cung dài ngày.",
    ],
    safetyConsiderations: [
      "Nắng gắt vào buổi trưa trên các đoạn ít bóng cây; nên xuất phát sớm và mang đủ nước.",
      "Giữ gìn vệ sinh chung, mang toàn bộ rác thải xuống núi theo đúng tinh thần Leave No Trace.",
      "Đi theo lối mòn quen thuộc và tránh di chuyển khi có mưa dông lớn.",
    ],
    image: "/images/dest-nui-chua-chan.webp",
    imageAlt: "Khung cảnh trên đỉnh Núi Chứa Chan, Đồng Nai",
  },
  {
    slug: "nui-dinh",
    orderNumber: "10",
    name: "Núi Dinh",
    englishTag: "COASTAL FOREST TRAIL",
    location: "Thành phố Bà Rịa – Thị xã Phú Mỹ, tỉnh Bà Rịa – Vũng Tàu",
    region: "Đông Nam Bộ",
    elevation: "Khoảng 504 m",
    elevationNote: "Khối núi rừng ven biển khu vực Bà Rịa – Vũng Tàu.",
    difficulty: "Cơ bản",
    difficultyNote:
      "Phù hợp cho người mới bắt đầu làm quen với đi bộ đường rừng, dốc thoai thoải xen kẽ các đoạn đá suối.",
    shortIntro:
      "Cung đường rừng xanh mát gần biển với suối đá, tán rừng rợp bóng và không gian lý tưởng cho những bước chân đầu tiên.",
    editorialOverview:
      "Khép lại hành trình từ Bắc vào Nam là Núi Dinh — điểm khởi đầu nhẹ nhàng và gần gũi với thiên nhiên miền duyên hải. Dưới tán rừng xanh và bên những con suối nhỏ, người mới tập trekking có thể làm quen với kỹ năng di chuyển đường mòn và giữ nhịp thở ổn định.",
    highlights: [
      "Địa hình vừa sức, phù hợp làm bước đệm cho người mới làm quen trekking.",
      "Không gian rừng cây xanh mát kết hợp suối đá tự nhiên.",
      "Thuận tiện kết hợp rèn luyện thể lực cuối tuần từ TP.HCM và vùng lân cận.",
    ],
    safetyConsiderations: [
      "Đá quanh khu vực suối dễ bám rêu trơn trượt; cần chú ý từng bước chân.",
      "Không tách lẻ vào các nhánh đường mòn ít người qua lại để tránh lạc hướng.",
      "Mang theo nước uống, thuốc chống muỗi và túi đựng rác cá nhân.",
    ],
    image: "/images/dest-nui-dinh.webp",
    imageAlt: "Suối đá và rừng cây tự nhiên tại Núi Dinh, Bà Rịa – Vũng Tàu",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((item) => item.slug === slug);
}
