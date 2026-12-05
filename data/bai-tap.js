/*
  Câu hỏi trang Bài tập (bai-tap.html). Soạn từ nội dung 2 cuốn booklet (bản PDF ngày 5/12/2026).
  4 đề: mỗi cuốn 2 đề. Mỗi đề 12 câu trắc nghiệm + 2 câu đúng sai (mỗi câu 4 ý a, b, c, d).

  Cách sửa:
  - Trắc nghiệm: "hoi" là câu hỏi, "chon" là 4 phương án theo thứ tự A, B, C, D,
    "dung" là số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D).
  - Đúng sai: "dan" là đoạn dẫn, "y" là 4 ý; mỗi ý có "noi" (nhận định) và "dung" (true = Đúng, false = Sai).
  - "trang" là số trang trong booklet có thông tin đó, hiện ra sau khi nộp bài để học sinh xem lại.

  Lưu ý: cuốn 2 thiếu nội dung trang 10, 11, 12 (bản PDF bị trống), nên phần kinh tế mới có câu hỏi ở trang 9.
*/

window.BAI_TAP = [
  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 1 ===================== */
  {
    id: "vhls-1", sach: "vhls", so: 1,
    tracNghiem: [
      { trang: 4, hoi: "Nguyễn Tri Phương quê ở đâu?",
        chon: ["Làng Đường Long, Phong Điền", "Làng Thanh Hương, Hương Trà", "Làng Lại Ân (làng Sình)", "Làng Thanh Thủy Chánh"], dung: 0 },
      { trang: 4, hoi: "Năm 1858, Nguyễn Tri Phương tổ chức phòng thủ chống Pháp ở đâu?",
        chon: ["Gia Định", "Hà Nội", "Đà Nẵng", "Huế"], dung: 2 },
      { trang: 5, hoi: "Đặng Huy Trứ được xem là ông tổ của nghề nào ở Việt Nam?",
        chon: ["In tranh khắc gỗ", "Nhiếp ảnh", "Làm báo", "Đúc tiền"], dung: 1 },
      { trang: 5, hoi: "Năm 1869, Đặng Huy Trứ mở hiệu ảnh tên là gì?",
        chon: ["Nữ công học hội", "Ty Bình Chuẩn", "Huệ Nam Điện", "Cảm Hiếu Đường"], dung: 3 },
      { trang: 6, hoi: "Chiều 23/8/1945, cuộc mít tinh tuyên bố thành lập chính quyền cách mạng ở Huế diễn ra ở đâu?",
        chon: ["Ngọ Môn", "Sân vận động Huế", "Kỳ Đài Huế", "Cửa Thượng Tứ"], dung: 1 },
      { trang: 6, hoi: "Vua Bảo Đại thoái vị tại Ngọ Môn vào ngày nào?",
        chon: ["23/8/1945", "30/8/1945", "2/9/1945", "26/3/1975"], dung: 1 },
      { trang: 7, hoi: "Sáng 26/3/1975, lá cờ cách mạng tung bay ở đâu, báo hiệu Huế được giải phóng hoàn toàn?",
        chon: ["Đỉnh Kỳ Đài Huế", "Cầu Trường Tiền", "Sân vận động Huế", "Chợ Đông Ba"], dung: 0 },
      { trang: 9, hoi: "Trong sự tích “Trả lại chén ngọc”, ai đã ngậm chén ngọc lên trả vua Minh Mạng?",
        chon: ["Một ngư dân", "Một vị quan hầu", "Một con rùa lớn", "Một con cá chép"], dung: 2 },
      { trang: 9, hoi: "Tên “Điện Hòn Chén” là do dân gian đọc trại từ tên nào?",
        chon: ["Huệ Nam Điện", "Điện Hoàn Chén", "Điện Thái Hòa", "Điện Ngọc Trản"], dung: 1 },
      { trang: 10, hoi: "Làng Sình (tên chữ là làng Lại Ân) nằm ở đâu?",
        chon: ["Bên phá Tam Giang", "Dưới chân núi Ngọc Trản", "Ngã ba Bằng Lãng", "Ngã ba sông Hương và sông Bồ"], dung: 3 },
      { trang: 11, hoi: "Vua Minh Mạng là vị vua thứ mấy của triều Nguyễn?",
        chon: ["Thứ nhất", "Thứ hai", "Thứ ba", "Thứ tư"], dung: 1 },
      { trang: 12, hoi: "Năm 1926, Đạm Phương Nữ Sử lập và làm hội trưởng tổ chức nào?",
        chon: ["Nữ công học hội", "Hội Phụ nữ cứu quốc", "Báo Tiếng Dân", "Ty Bình Chuẩn"], dung: 0 }
    ],
    dungSai: [
      { trang: 4,
        dan: "Nguyễn Tri Phương (1800–1873) là vị tướng triều Nguyễn. Ông chỉ huy chống Pháp ở nhiều mặt trận, từ Đà Nẵng đến Gia Định. Khi thành Hà Nội thất thủ (20/11/1873), ông bị thương, bị bắt nhưng vẫn giữ trọn khí tiết.",
        y: [
          { noi: "Ông phục vụ ba đời vua Minh Mạng, Thiệu Trị, Tự Đức.", dung: true },
          { noi: "Đại đồn Chí Hòa thất thủ năm 1873.", dung: false },
          { noi: "Sau khi bị bắt, ông chấp nhận hợp tác với Pháp để cứu quân sĩ.", dung: false },
          { noi: "Ông còn lập đồn điền ở Nam Kỳ để củng cố hậu phương.", dung: true }
        ] },
      { trang: 10,
        dan: "Tranh làng Sình ra đời khoảng thế kỷ XVI–XVII. Nghệ nhân in nét viền đen từ bản khắc gỗ rồi dùng cọ rễ dứa dại tô màu. Tranh chủ yếu dùng trong nghi lễ cúng bái, giải hạn.",
        y: [
          { noi: "Lớp bột vỏ sò điệp quét lên giấy dó giúp tranh có độ óng ánh.", dung: true },
          { noi: "Bản khắc để in nét viền được làm bằng gỗ thông.", dung: false },
          { noi: "Màu tranh lấy từ cỏ cây, khoáng vật như hoa hòe, lá chàm, gạch non, tro rơm.", dung: true },
          { noi: "Tranh làng Sình chủ yếu được treo để trang trí nhà cửa quanh năm.", dung: false }
        ] }
    ]
  },

  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 2 ===================== */
  {
    id: "vhls-2", sach: "vhls", so: 2,
    tracNghiem: [
      { trang: 4, hoi: "Nguyễn Tri Phương sinh và mất vào năm nào?",
        chon: ["1825–1874", "1791–1841", "1800–1873", "1881–1947"], dung: 2 },
      { trang: 5, hoi: "Đặng Huy Trứ sáng tác khoảng bao nhiêu bài thơ, văn?",
        chon: ["Khoảng 200 bài", "Khoảng 500 bài", "Trên 2000 bài", "Trên 10.000 bài"], dung: 2 },
      { trang: 6, hoi: "Tháng 8/1945, tổ chức nào phát động nhân dân Thừa Thiên – Huế nổi dậy giành chính quyền?",
        chon: ["Ủy ban Khởi nghĩa Thừa Thiên – Huế", "Quân đoàn 2", "Nữ công học hội", "Triều đình Huế"], dung: 0 },
      { trang: 6, hoi: "Câu nói “Trẫm muốn được làm dân một nước tự do, hơn làm vua một nước bị trị” là của ai?",
        chon: ["Vua Minh Mạng", "Vua Tự Đức", "Vua Đồng Khánh", "Vua Bảo Đại"], dung: 3 },
      { trang: 7, hoi: "Từ ngày 5/3 đến 25/3/1975, lực lượng nào phối hợp với lực lượng vũ trang địa phương chia cắt, khóa đường rút ra biển của địch ở Huế?",
        chon: ["Quân đoàn 1", "Quân đoàn 2", "Quân đoàn 3", "Quân đoàn 4"], dung: 1 },
      { trang: 7, hoi: "Binh lính Sài Gòn gọi giàn hỏa tiễn H12 của bộ đội ta là gì?",
        chon: ["“Rồng lửa”", "“Pháo đài bay”", "“B52 của Việt Cộng”", "“Sấm sét miền Trung”"], dung: 2 },
      { trang: 7, hoi: "Giải phóng Huế tạo bàn đạp để giải phóng thành phố nào vào ngày 29/3/1975?",
        chon: ["Đà Nẵng", "Quảng Trị", "Buôn Ma Thuột", "Sài Gòn"], dung: 0 },
      { trang: 9, hoi: "Theo sự tích, vua Minh Mạng làm rơi chén ngọc khi đang làm gì?",
        chon: ["Tế lễ ở điện Hòn Chén", "Ngự thuyền rồng ngắm cảnh trên sông Hương", "Đi săn trên núi Ngọc Trản", "Dự yến ở Ngọ Môn"], dung: 1 },
      { trang: 9, hoi: "Thời vua Đồng Khánh, điện Hòn Chén có tên chính thức là gì?",
        chon: ["Cảm Hiếu Đường", "Điện Hoàn Chén", "Huệ Nam Điện", "Điện Thái Hòa"], dung: 2 },
      { trang: 10, hoi: "Tranh làng Sình có ba nhóm đề tài chính nào?",
        chon: ["Phong cảnh, hoa lá, chim muông", "Nhân vật, súc vật, đồ vật", "Lịch sử, truyền thuyết, sinh hoạt", "Tết, lễ hội, chợ quê"], dung: 1 },
      { trang: 11, hoi: "Vua Minh Mạng đưa thơ “bước ra đời thực” bằng cách nào?",
        chon: ["In thơ lên tranh làng Sình", "Đăng thơ trên báo Nam Phong", "Khắc thơ trên cung điện, lăng tẩm", "Cho hát thơ trên thuyền rồng"], dung: 2 },
      { trang: 11, hoi: "Hai câu “Mặc ấm ghi ơn người dệt vải, / Ăn no nhớ nghĩa kẻ đồng xa” trong bài “Vị nông ngâm” của vua Minh Mạng thể hiện điều gì?",
        chon: ["Niềm vui chiến thắng giặc ngoại xâm", "Nỗi nhớ quê nhà nơi xa", "Tình yêu đôi lứa", "Lòng biết ơn người làm ruộng, người dệt vải"], dung: 3 }
    ],
    dungSai: [
      { trang: 5,
        dan: "Đặng Huy Trứ (1825–1874) là nhà canh tân, cải cách, tiên phong đưa kỹ thuật mới vào nước ta. Ông cũng là nhà thơ, nhà văn tiêu biểu.",
        y: [
          { noi: "Năm 1869, ông mở hiệu ảnh Cảm Hiếu Đường.", dung: true },
          { noi: "Ông hai lần đi sứ Hương Cảng (1865, 1867) để tìm hiểu kỹ thuật phương Tây.", dung: true },
          { noi: "Ông chỉ làm văn chương, không tham gia việc quân.", dung: false },
          { noi: "Nhà thờ Đặng Huy Trứ là di tích lịch sử cấp tỉnh.", dung: false }
        ] },
      { trang: 12,
        dan: "Đạm Phương Nữ Sử (1881–1947) sinh ra trong nhung lụa nhưng chọn ngòi bút và bục giảng để khai dân trí cho nữ giới. Bà viết: “Nữ giới mà có học thức, là ích lợi chung trong xã hội, chớ có riêng vì người đàn bà có lợi.”",
        y: [
          { noi: "Bà là con gái vua Minh Mạng.", dung: false },
          { noi: "Bà thông thạo cả Hán văn và Pháp văn.", dung: true },
          { noi: "Bà chỉ viết cho một tờ báo duy nhất.", dung: false },
          { noi: "Nữ công học hội là tổ chức đầu tiên do phụ nữ Việt Nam lập và lãnh đạo.", dung: true }
        ] }
    ]
  },

  /* ===================== CUỐN 2: ĐỊA LÝ – KINH TẾ, ĐỀ 1 ===================== */
  {
    id: "dlkt-1", sach: "dlkt", so: 1,
    tracNghiem: [
      { trang: 4, hoi: "Sông Hương bắt nguồn từ đâu?",
        chon: ["Dãy Trường Sơn", "Dãy Hoàng Liên Sơn", "Núi Ngọc Trản", "Phá Tam Giang"], dung: 0 },
      { trang: 4, hoi: "Hai nhánh Tả Trạch và Hữu Trạch gặp nhau ở đâu để thành sông Hương?",
        chon: ["Chân đồi Thiên Mụ", "Ngã ba sông Hương và sông Bồ", "Ngã ba Bằng Lãng", "Cửa Thuận An"], dung: 2 },
      { trang: 4, hoi: "Sông Hương đổ ra đâu?",
        chon: ["Thẳng ra biển Đông", "Phá Tam Giang", "Sông Bồ", "Vịnh Chân Mây"], dung: 1 },
      { trang: 5, hoi: "Cầu Trường Tiền do ai thiết kế và thi công?",
        chon: ["Bà Trần Thị Đạo", "Triều đình nhà Nguyễn", "Một công ty Nhật Bản", "Hãng Eiffel (Pháp)"], dung: 3 },
      { trang: 5, hoi: "Vì sao cầu có tên Trường Tiền?",
        chon: ["Cầu được xây bằng rất nhiều tiền", "Gần chân cầu phía bờ Bắc từng có xưởng đúc tiền của triều Nguyễn", "Cầu nối với chợ Đông Ba buôn bán tấp nập", "Đó là tên vị quan cho xây cầu"], dung: 1 },
      { trang: 6, hoi: "Cầu ngói Thanh Toàn được xây năm nào?",
        chon: ["1776", "1847", "1899", "1906"], dung: 0 },
      { trang: 6, hoi: "Cầu ngói Thanh Toàn có kiến trúc như thế nào?",
        chon: ["Cầu thép 6 nhịp dầm vành lược", "Cầu đá vòm, không có mái", "Cầu gỗ có mái che, kiểu “thượng gia hạ kiều”", "Cầu tre bắc tạm qua sông"], dung: 2 },
      { trang: 7, hoi: "Huế thuộc vùng nào?",
        chon: ["Tây Nguyên", "Duyên hải Bắc Trung Bộ", "Duyên hải Nam Trung Bộ", "Đồng bằng sông Hồng"], dung: 1 },
      { trang: 7, hoi: "Theo booklet, Huế đứng đầu cả nước về đặc điểm khí hậu nào?",
        chon: ["Mưa nhiều nhất", "Nắng nóng nhất", "Lạnh nhất", "Khô hạn nhất"], dung: 0 },
      { trang: 7, hoi: "Dải đầm phá lớn nhất Đông Nam Á ở Huế là:",
        chon: ["Đầm Lập An", "Vịnh Chân Mây", "Hồ Truồi", "Phá Tam Giang"], dung: 3 },
      { trang: 9, hoi: "Theo booklet, dân số Huế khoảng bao nhiêu?",
        chon: ["626,5 nghìn người", "1,19 triệu người", "2,5 triệu người", "680 nghìn người"], dung: 1 },
      { trang: 9, hoi: "Huế ưu tiên phát triển mô hình đô thị di sản như thế nào?",
        chon: ["“Xanh – thông minh – giàu bản sắc”", "“Công nghiệp – hiện đại – quy mô lớn”", "“Cảng biển – thương mại – tài chính”", "“Nông thôn – sinh thái – khép kín”"], dung: 0 }
    ],
    dungSai: [
      { trang: 4,
        dan: "Thay vì chảy thẳng ra biển như đa số sông miền Trung, sông Hương bẻ ngoặt nhiều khúc quanh co dưới chân núi Ngọc Trản và đồi Thiên Mụ. Độ dốc giảm hẳn nên khi qua Kinh thành Huế, nước chảy chậm như mặt hồ.",
        y: [
          { noi: "Từ ngã ba Bằng Lãng trở đi, dòng sông mới mang tên Hương Giang.", dung: true },
          { noi: "Sông Hương chảy xiết nhất khi đi qua Kinh thành Huế.", dung: false },
          { noi: "Thuyền rồng và dịch vụ du lịch là một giá trị kinh tế của sông Hương.", dung: true },
          { noi: "Sông Hương chỉ có một nhánh bắt nguồn từ núi rừng phía tây.", dung: false }
        ] },
      { trang: 9,
        dan: "Huế có lực lượng lao động khoảng 626,5 nghìn người, mạnh về giáo dục – y tế. Hạ tầng gồm cảng Chân Mây, sân bay Phú Bài, cao tốc Bắc – Nam và các khu công nghiệp.",
        y: [
          { noi: "Tỉ lệ đô thị hóa của Huế trên 68%.", dung: true },
          { noi: "Huế đã đủ nhân lực kỹ thuật cao.", dung: false },
          { noi: "Dệt may, xơ sợi, thủy sản là những mặt hàng xuất khẩu chủ lực.", dung: true },
          { noi: "Kinh tế số và kinh tế biển là những hướng được ưu tiên.", dung: true }
        ] }
    ]
  },

  /* ===================== CUỐN 2: ĐỊA LÝ – KINH TẾ, ĐỀ 2 ===================== */
  {
    id: "dlkt-2", sach: "dlkt", so: 2,
    tracNghiem: [
      { trang: 4, hoi: "Sông Hương chảy chậm như mặt hồ khi đi qua đâu?",
        chon: ["Ngã ba Bằng Lãng", "Núi rừng phía tây", "Kinh thành Huế", "Phá Tam Giang"], dung: 2 },
      { trang: 4, hoi: "Hai nhánh tạo nên sông Hương là:",
        chon: ["Tả Trạch và Hữu Trạch", "Sông Bồ và sông Ô Lâu", "Tả Trạch và sông Bồ", "Hữu Trạch và sông Truồi"], dung: 0 },
      { trang: 4, hoi: "Giá trị văn hóa nào gắn với sông Hương?",
        chon: ["Hô bài chòi ngày Tết trên cầu", "Ca Huế, lễ hội trên sông", "In tranh khắc gỗ", "Khắc thơ trên lăng tẩm"], dung: 1 },
      { trang: 5, hoi: "Cầu Trường Tiền dài bao nhiêu?",
        chon: ["301,1 mét", "410 mét", "501,1 mét", "401,1 mét"], dung: 3 },
      { trang: 5, hoi: "Năm 1899, cầu Trường Tiền có tên khai sinh là gì?",
        chon: ["Cầu Thành Thái", "Cầu Đông Ba", "Cầu Lê Lợi", "Cầu Bạch Hổ"], dung: 0 },
      { trang: 5, hoi: "Cầu Trường Tiền mang phong cách kiến trúc nào?",
        chon: ["Baroque", "Gothic", "Cổ điển Á Đông", "Hiện đại"], dung: 1 },
      { trang: 6, hoi: "Cầu ngói Thanh Toàn nằm ở làng nào?",
        chon: ["Lại Ân", "Đường Long", "Thanh Thủy Chánh", "Thanh Hương"], dung: 2 },
      { trang: 6, hoi: "Ai đã dày công xây dựng cầu ngói Thanh Toàn?",
        chon: ["Đạm Phương Nữ Sử", "Vua Minh Mạng", "Hãng Eiffel", "Bà Trần Thị Đạo"], dung: 3 },
      { trang: 7, hoi: "Ngoài biển Đông, Huế còn giáp với quốc gia nào?",
        chon: ["Lào", "Campuchia", "Thái Lan", "Trung Quốc"], dung: 0 },
      { trang: 7, hoi: "Cảng nước sâu của Huế được nhắc tới trong booklet là:",
        chon: ["Cảng Cam Ranh", "Cảng Chân Mây", "Cảng Hải Phòng", "Cảng Dung Quất"], dung: 1 },
      { trang: 7, hoi: "Loài thú được gọi là “kỳ lân châu Á”, phát hiện ở vùng rừng núi phía tây Huế, là:",
        chon: ["Hổ Đông Dương", "Bò tót", "Sao la", "Voọc chà vá"], dung: 2 },
      { trang: 9, hoi: "Sân bay của Huế được nhắc tới trong booklet là:",
        chon: ["Sân bay Đà Nẵng", "Sân bay Chu Lai", "Sân bay Đồng Hới", "Sân bay Phú Bài"], dung: 3 }
    ],
    dungSai: [
      { trang: "5 và 6",
        dan: "Cầu Trường Tiền bắc qua sông Hương giữa lòng thành phố Huế. Cầu ngói Thanh Toàn là cầu gỗ có mái che ở làng Thanh Thủy Chánh.",
        y: [
          { noi: "Cầu Trường Tiền nối Kinh thành – chợ Đông Ba (bờ Bắc) với đường Lê Lợi (bờ Nam).", dung: true },
          { noi: "Hơn 100 năm qua, cầu Trường Tiền chưa từng bị gãy sập.", dung: false },
          { noi: "Cầu ngói Thanh Toàn dài hơn cầu Trường Tiền.", dung: false },
          { noi: "Mỗi dịp Tết, cầu ngói Thanh Toàn thành nơi hô bài chòi và họp chợ quê.", dung: true }
        ] },
      { trang: 7,
        dan: "Huế thuộc vùng duyên hải Bắc Trung Bộ và vùng kinh tế trọng điểm miền Trung, giáp biển Đông và Lào. Lãnh thổ có đủ núi, đồi, đồng bằng ven biển và biển đảo.",
        y: [
          { noi: "Thềm lục địa của Huế rộng và nông.", dung: false },
          { noi: "Khí hậu Huế mang tính chuyển tiếp giữa miền Bắc và miền Nam.", dung: true },
          { noi: "Huế ít chịu ảnh hưởng của bão và áp thấp nhiệt đới.", dung: false },
          { noi: "Lãnh thổ đa dạng giúp Huế hình thành cơ cấu nông – lâm – thủy sản kết hợp.", dung: true }
        ] }
    ]
  }
];
