/*
  Câu hỏi trang Bài tập (bai-tap.html). Soạn từ nội dung 2 cuốn booklet (bản hoàn chỉnh 8/12/2026).
  10 đề: mỗi cuốn 5 đề (đề 3, 4, 5 thêm ngày 17/12/2026). Mỗi đề 12 câu trắc nghiệm + 2 câu đúng sai (mỗi câu 4 ý a, b, c, d).

  Cách sửa:
  - Trắc nghiệm: "hoi" là câu hỏi, "chon" là 4 phương án theo thứ tự A, B, C, D,
    "dung" là số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D).
  - Đúng sai: "dan" là đoạn dẫn, "y" là 4 ý; mỗi ý có "noi" (nhận định) và "dung" (true = Đúng, false = Sai).
  - "trang" là số trang trong booklet có thông tin đó, hiện ra sau khi nộp bài để học sinh xem lại.

  Mọi câu chỉ hỏi điều có trong booklet, kể cả trang 10, 11, 12 của cuốn 2.
*/

window.BAI_TAP = [
  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 1 ===================== */
  {
    id: "vhls-1", sach: "vhls", so: 1,
    tracNghiem: [
      { trang: 4, hoi: "Nguyễn Tri Phương quê ở đâu?",
        chon: ["Làng Đường Long, Phong Điền", "Làng Thanh Lương, Hương Trà", "Làng Lại Ân (làng Sình)", "Làng Thanh Thủy Chánh"], dung: 0 },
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

  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 3 ===================== */
  {
    id: "vhls-3", sach: "vhls", so: 3,
    tracNghiem: [
      { trang: 4, hoi: "Những năm 1860–1861, Nguyễn Tri Phương chỉ huy chống Pháp ở đâu?",
        chon: ["Thành Hà Nội", "Gia Định – Đại đồn Chí Hòa", "Cửa Thuận An", "Quảng Ngãi"], dung: 1 },
      { trang: 4, hoi: "Nguyễn Tri Phương bị thương và bị bắt khi thành Hà Nội thất thủ vào ngày nào?",
        chon: ["23/8/1945", "20/11/1858", "26/3/1861", "20/11/1873"], dung: 3 },
      { trang: 5, hoi: "Đặng Huy Trứ quản lý cơ quan nào để thúc đẩy thương mại?",
        chon: ["Ty Bình Chuẩn", "Bộ Công", "Nữ công học hội", "Cảm Hiếu Đường"], dung: 0 },
      { trang: 6, hoi: "Nhân dân Thừa Thiên – Huế nổi dậy tháng 8/1945 là nhờ chớp thời cơ nào?",
        chon: ["Vua Bảo Đại thoái vị", "Quân Pháp rút khỏi Huế", "Phát xít Nhật đầu hàng Đồng minh", "Quân đoàn 2 tiến vào thành phố"], dung: 2 },
      { trang: 6, hoi: "Cuộc mít tinh chiều 23/8/1945 có khoảng bao nhiêu người dân tham dự?",
        chon: ["1.500 người", "15.000 người", "150.000 người", "1.500.000 người"], dung: 2 },
      { trang: 7, hoi: "Huế được giải phóng trong thế tiến công thần tốc sau thắng lợi ở đâu?",
        chon: ["Tây Nguyên", "Đà Nẵng", "Sài Gòn", "Đồng bằng sông Cửu Long"], dung: 0 },
      { trang: 9, hoi: "Ngôi điện trong sự tích “Trả lại chén ngọc” nằm trên núi nào?",
        chon: ["Núi Ngự Bình", "Núi Ngọc Trản", "Núi Bạch Mã", "Đồi Thiên Mụ"], dung: 1 },
      { trang: 10, hoi: "Tranh làng Sình in trên loại giấy nào?",
        chon: ["Giấy nhuộm đỏ", "Giấy báo", "Giấy lụa", "Giấy dó"], dung: 3 },
      { trang: 10, hoi: "Cúng xong, người ta thường làm gì với tranh làng Sình?",
        chon: ["Treo lại quanh năm", "Hóa (đốt) ngay", "Thả xuống sông Hương", "Đem tặng hàng xóm"], dung: 1 },
      { trang: 11, hoi: "Nhan đề bài thơ “Vị nông ngâm” của vua Minh Mạng nghĩa là gì?",
        chon: ["Khúc ngâm vì nhà nông", "Khúc ca trên sông Hương", "Lời răn các quan", "Bài thơ mừng thắng trận"], dung: 0 },
      { trang: 12, hoi: "Tên khai sinh của Đạm Phương Nữ Sử là gì?",
        chon: ["Trần Thị Đạo", "Triệu Thị Trinh", "Nguyễn Phúc Đồng Canh", "Hồ Xuân Hương"], dung: 2 },
      { trang: 12, hoi: "Năm 1918, bài báo đầu tiên của Đạm Phương Nữ Sử in trên tờ nào?",
        chon: ["Tiếng Dân", "Hữu Thanh", "Trung Bắc tân văn", "Nam Phong"], dung: 3 }
    ],
    dungSai: [
      { trang: 6,
        dan: "Ngày 23/8/1945, hàng vạn quần chúng từ các huyện tiến vào nội thành Huế, chiếm giữ các công sở trọng yếu. Cùng ngày, chính quyền cách mạng được tuyên bố thành lập.",
        y: [
          { noi: "Các công sở được chiếm giữ trong hòa bình.", dung: true },
          { noi: "Cuộc mít tinh diễn ra từ sáng sớm, trước khi quần chúng vào nội thành.", dung: false },
          { noi: "Thắng lợi này mở đường cho sự kiện vua Bảo Đại thoái vị.", dung: true },
          { noi: "Lúc đó vua Bảo Đại đã thoái vị được một tuần.", dung: false }
        ] },
      { trang: 9,
        dan: "Truyện kể vua Minh Mạng lỡ tay đánh rơi chén ngọc xuống dòng sông Hương sâu thẳm. Từ chuyện lạ xảy ra sau đó, dân gian đặt tên cho một ngôi điện bên sông.",
        y: [
          { noi: "Quân lính lặn xuống sông mò được chén ngọc trả vua.", dung: false },
          { noi: "Khi chén rơi, ai nấy đều ngỡ báu vật đã mất.", dung: true },
          { noi: "Qua thời gian, giọng địa phương đọc trại “Hoàn Chén” thành “Hòn Chén”.", dung: true },
          { noi: "Hòn Chén là tên chính thức duy nhất triều Nguyễn đặt cho điện.", dung: false }
        ] }
    ]
  },

  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 4 ===================== */
  {
    id: "vhls-4", sach: "vhls", so: 4,
    tracNghiem: [
      { trang: 4, hoi: "Bị thương và bị bắt sau khi thành Hà Nội thất thủ, Nguyễn Tri Phương đã làm gì?",
        chon: ["Trốn về Huế tập hợp quân", "Xin triều đình cho từ quan", "Nhận chữa trị rồi tiếp tục cầm quân", "Từ chối băng bó, tuyệt thực để giữ khí tiết"], dung: 3 },
      { trang: 5, hoi: "Đặng Huy Trứ hai lần đi sứ Hương Cảng và đã làm gì để canh tân đất nước?",
        chon: ["Mua vũ khí cho triều đình", "Tìm hiểu kỹ thuật phương Tây, gửi sách báo về nước", "Ký hiệp ước với Pháp", "Mở trường dạy chữ Hán"], dung: 1 },
      { trang: 5, hoi: "Quê của Đặng Huy Trứ là làng nào?",
        chon: ["Làng Thanh Lương", "Làng Đường Long", "Làng Lại Ân", "Làng Thanh Thủy Chánh"], dung: 0 },
      { trang: 6, hoi: "Thắng lợi ngày 23/8/1945 ở Huế có đặc điểm gì nổi bật?",
        chon: ["Kéo dài nhiều tháng giao tranh", "Có quân Đồng minh hỗ trợ", "Nhanh chóng, không đổ máu", "Chỉ diễn ra ở các huyện"], dung: 2 },
      { trang: 6, hoi: "Trong bức ảnh tư liệu ngày 23/8/1945 ở booklet, nhân dân đang kéo vào cửa nào?",
        chon: ["Ngọ Môn", "Cửa Đông Ba", "Cửa Hiển Nhơn", "Cửa Thượng Tứ"], dung: 3 },
      { trang: 7, hoi: "Giải phóng Huế nằm trong cuộc tiến công nào?",
        chon: ["Tổng tiến công và nổi dậy mùa Xuân 1975", "Chiến dịch Điện Biên Phủ", "Tổng tiến công Tết Mậu Thân 1968", "Chiến dịch Biên giới"], dung: 0 },
      { trang: 7, hoi: "Giải phóng Huế đã đập tan điều gì của đối phương?",
        chon: ["Căn cứ hải quân lớn nhất miền Nam", "Sân bay quân sự ở Tây Nguyên", "Tuyến phòng thủ mạnh nhất ở phía Bắc", "Cơ quan đầu não ở Sài Gòn"], dung: 2 },
      { trang: 9, hoi: "“Hoàn Chén” nghĩa là gì?",
        chon: ["Chén hình tròn", "Trả lại chén", "Chén bằng ngọc", "Hòn núi giống cái chén"], dung: 1 },
      { trang: 10, hoi: "Nghệ nhân làng Sình tô màu cho tranh bằng gì?",
        chon: ["Cọ rễ dứa dại", "Bút lông thỏ", "Khăn lụa", "Chổi rơm"], dung: 0 },
      { trang: 10, hoi: "Người Huế ghi gì lên tranh nhân vật làng Sình để làm “hình nhân thế mạng”?",
        chon: ["Lời chúc năm mới", "Tên nghệ nhân làm tranh", "Một câu đối", "Họ tên, tuổi của từng người trong nhà"], dung: 3 },
      { trang: 11, hoi: "Booklet nhận xét thơ vua Minh Mạng như thế nào?",
        chon: ["Trào phúng, châm biếm", "Uy nghiêm của bậc đế vương nhưng rất gần đời sống", "Buồn bã, hoài cổ", "Lãng mạn, chỉ viết về tình yêu"], dung: 1 },
      { trang: 12, hoi: "Đạm Phương Nữ Sử viết bao nhiêu bài cho Trung Bắc tân văn, Thực nghiệp dân báo, Hữu Thanh, Tiếng Dân…?",
        chon: ["Khoảng 20 bài", "Khoảng 100 bài", "Hơn 200 bài", "Trên 2000 bài"], dung: 2 }
    ],
    dungSai: [
      { trang: 7,
        dan: "Từ ngày 5/3 đến 25/3/1975, quân ta chia cắt, khóa chặt đường rút lui của địch. Sáng 26/3/1975, Quân Giải phóng tiến vào thành phố.",
        y: [
          { noi: "Đường rút lui bị khóa chặt là đường ra biển.", dung: true },
          { noi: "Thành phố Huế bị tàn phá gần như hoàn toàn trong chiến dịch.", dung: false },
          { noi: "Huế được giải phóng sau Đà Nẵng.", dung: false },
          { noi: "Giàn hỏa tiễn H12 gọn nhẹ, cơ động được từ rừng núi xuống đồng bằng.", dung: true }
        ] },
      { trang: 11,
        dan: "Vua Minh Mạng (1791–1841) được biết đến trong lịch sử chính trị và cả trong hoạt động sáng tác thơ văn. “Vị nông ngâm” là một bài thơ của ông.",
        y: [
          { noi: "Cảnh sắc Huế không hề xuất hiện trong thơ ông.", dung: false },
          { noi: "Ông dùng thơ để tự răn mình, lo chuyện mùa màng, chính sự.", dung: true },
          { noi: "Câu “Lõm bõm đồng sâu áo bạc tà” gợi nỗi vất vả của người làm ruộng.", dung: true },
          { noi: "Ông là vị vua cuối cùng của triều Nguyễn.", dung: false }
        ] }
    ]
  },

  /* ===================== CUỐN 1: VĂN HÓA – LỊCH SỬ, ĐỀ 5 ===================== */
  {
    id: "vhls-5", sach: "vhls", so: 5,
    tracNghiem: [
      { trang: 4, hoi: "Đâu là một chức danh của Nguyễn Tri Phương?",
        chon: ["Biện lý bộ Hộ", "Quản lý Ty Bình Chuẩn", "Võ hiển điện Đại học sĩ", "Bố chính sứ"], dung: 2 },
      { trang: 4, hoi: "Francis Garnier, kẻ trực tiếp đánh thành Hà Nội năm 1873, bị lực lượng nào phục kích tại Cầu Giấy?",
        chon: ["Quân Cờ Đen", "Nghĩa quân Cần Vương", "Quân Nhật", "Quân Tây Sơn"], dung: 0 },
      { trang: 5, hoi: "Tác phẩm nào là của Đặng Huy Trứ?",
        chon: ["Vị nông ngâm", "Bà Triệu", "Truyện Kiều", "Từ thụ yếu quy"], dung: 3 },
      { trang: 6, hoi: "Cuộc mít tinh ngày 23/8/1945 ở Huế diễn ra lúc mấy giờ?",
        chon: ["6 giờ", "12 giờ", "16 giờ", "20 giờ"], dung: 2 },
      { trang: 6, hoi: "Chiều 30/8/1945 tại Ngọ Môn, vua Bảo Đại trao lại những gì khi thoái vị?",
        chon: ["Áo bào và mũ miện", "Ấn vàng và bảo kiếm nạm ngọc", "Chén ngọc và thuyền rồng", "Cờ và trống trận"], dung: 1 },
      { trang: 7, hoi: "Thắng lợi ở Huế, Đà Nẵng tạo đà tiến tới chiến dịch nào để thống nhất đất nước?",
        chon: ["Chiến dịch Hồ Chí Minh", "Chiến dịch Tây Nguyên", "Chiến dịch Biên giới", "Chiến dịch Điện Biên Phủ"], dung: 0 },
      { trang: 9, hoi: "Ngoài Huệ Nam Điện, điện Hòn Chén còn có tên chính thức nào?",
        chon: ["Cảm Hiếu Đường", "Ngọc Trản Sơn Từ", "Thiên Mụ Tự", "Hiếu Lăng"], dung: 1 },
      { trang: 10, hoi: "Vỏ sò điệp dùng làm tranh làng Sình lấy từ đâu?",
        chon: ["Sông Bồ", "Biển Lăng Cô", "Vịnh Chân Mây", "Phá Tam Giang"], dung: 3 },
      { trang: 10, hoi: "Ngày nay, làng Sình sáng tạo thêm dòng tranh nào để phục vụ du khách?",
        chon: ["Tranh sơn mài", "Tranh thêu", "Tranh trang trí, tranh hội vật", "Tranh kính"], dung: 2 },
      { trang: 11, hoi: "Vua Minh Mạng nhận xét thơ của vua Càn Long như thế nào?",
        chon: ["Khá thô kệch, thiếu tinh tế", "Rất trau chuốt, đáng học theo", "Buồn và khó hiểu", "Quá ngắn, không đủ ý"], dung: 0 },
      { trang: 11, hoi: "Bản dịch thơ bài “Vị nông ngâm” trong booklet là của ai?",
        chon: ["Đặng Huy Trứ", "Nguyễn Phước Hải Trung", "Đạm Phương Nữ Sử", "Nguyễn Tri Phương"], dung: 1 },
      { trang: 12, hoi: "Câu thơ “Cung đeo, gươm tuốt, lướt phong sương” của Đạm Phương Nữ Sử viết về ai?",
        chon: ["Hai Bà Trưng", "Bùi Thị Xuân", "Huyền Trân công chúa", "Bà Triệu"], dung: 3 }
    ],
    dungSai: [
      { trang: "4 và 5",
        dan: "Nguyễn Tri Phương (1800–1873) và Đặng Huy Trứ (1825–1874) là hai danh nhân xứ Huế sống vào thời thực dân Pháp đánh chiếm nước ta.",
        y: [
          { noi: "Cả hai ông đều tham gia chống Pháp.", dung: true },
          { noi: "Đặng Huy Trứ là người tổ chức phòng thủ Đà Nẵng năm 1858.", dung: false },
          { noi: "Nguyễn Tri Phương là người đưa kỹ thuật nhiếp ảnh về Việt Nam.", dung: false },
          { noi: "Booklet nhắc tới Đặng Huy Trứ là người giữ quan thanh liêm.", dung: true }
        ] },
      { trang: 12,
        dan: "Đạm Phương Nữ Sử (1881–1947) chọn ngòi bút và bục giảng để khai dân trí cho nữ giới.",
        y: [
          { noi: "Bà mất trước khi Nữ công học hội ra đời.", dung: false },
          { noi: "Bà là cháu nội vua Minh Mạng.", dung: true },
          { noi: "Nữ công học hội được lập tại Huế, do bà làm hội trưởng.", dung: true },
          { noi: "Theo bà, phụ nữ có học thức chỉ có lợi cho riêng phụ nữ.", dung: false }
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
      { trang: 5, hoi: "Cầu Trường Tiền rộng bao nhiêu?",
        chon: ["4,5 mét", "5,4 mét", "8,6 mét", "6,2 mét"], dung: 3 },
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
        chon: ["650 nghìn người", "1,19 triệu người", "2,5 triệu người", "880 nghìn người"], dung: 1 },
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
        dan: "Huế có lực lượng lao động hơn 650 nghìn người, mạnh về giáo dục – y tế. Hạ tầng gồm cảng Chân Mây, sân bay Phú Bài, cao tốc Bắc – Nam và các khu công nghiệp.",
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
        chon: ["Lại Ân", "Đường Long", "Thanh Thủy Chánh", "Thanh Lương"], dung: 2 },
      { trang: 6, hoi: "Ai đã dày công xây dựng cầu ngói Thanh Toàn?",
        chon: ["Đạm Phương Nữ Sử", "Vua Minh Mạng", "Vua Thành Thái", "Bà Trần Thị Đạo"], dung: 3 },
      { trang: 7, hoi: "Ngoài biển Đông, Huế còn giáp với quốc gia nào?",
        chon: ["Lào", "Campuchia", "Thái Lan", "Trung Quốc"], dung: 0 },
      { trang: 7, hoi: "Cảng nước sâu của Huế được nhắc tới trong booklet là:",
        chon: ["Cảng Cam Ranh", "Cảng Chân Mây", "Cảng Hải Phòng", "Cảng Dung Quất"], dung: 1 },
      { trang: 7, hoi: "Loài thú quý hiếm nào được gọi là “kỳ lân châu Á”?",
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
  },

  /* ===================== CUỐN 2: ĐỊA LÝ – KINH TẾ, ĐỀ 3 ===================== */
  {
    id: "dlkt-3", sach: "dlkt", so: 3,
    tracNghiem: [
      { trang: 4, hoi: "Trước khi qua Kinh thành Huế, sông Hương quanh co dưới chân núi và ngọn đồi nào?",
        chon: ["Núi Ngự Bình và đồi Vọng Cảnh", "Núi Ngọc Trản và đồi Thiên Mụ", "Núi Bạch Mã và đồi Thiên An", "Núi Kim Phụng và đồi Vọng Cảnh"], dung: 1 },
      { trang: 5, hoi: "Cầu Trường Tiền có mấy nhịp dầm thép vành lược?",
        chon: ["4 nhịp", "5 nhịp", "6 nhịp", "12 nhịp"], dung: 2 },
      { trang: 6, hoi: "Cầu ngói Thanh Toàn dài bao nhiêu?",
        chon: ["5,82 mét", "12,5 mét", "16,75 mét", "18,75 mét"], dung: 3 },
      { trang: 7, hoi: "Theo booklet, Huế nằm ngay vĩ tuyến nào?",
        chon: ["16° Bắc", "17° Bắc", "18° Bắc", "20° Bắc"], dung: 0 },
      { trang: 7, hoi: "Theo booklet, vùng kinh tế trọng điểm miền Trung gồm những nơi nào?",
        chon: ["Huế, Quảng Trị, Nghệ An, Hà Tĩnh", "Huế, Đà Nẵng, Quảng Ngãi, Gia Lai", "Đà Nẵng, Khánh Hòa, Lâm Đồng, Đắk Lắk", "Huế, Thanh Hóa, Nghệ An, Đà Nẵng"], dung: 1 },
      { trang: 9, hoi: "Nghị quyết nào được nhắc tới khi nói về cơ chế đặc thù của Huế?",
        chon: ["Nghị quyết 18", "Nghị quyết 28", "Nghị quyết 38", "Nghị quyết 48"], dung: 2 },
      { trang: 10, hoi: "Mỗi năm Huế có khoảng bao nhiêu người gia nhập thị trường lao động?",
        chon: ["2.000 người", "5.000 người", "8.000 người", "10.000 người"], dung: 3 },
      { trang: 10, hoi: "Trong sự dịch chuyển nghề nghiệp ở Huế, lĩnh vực nào giảm dần tỷ trọng?",
        chon: ["Nông nghiệp thuần túy", "Công nghệ cao", "Du lịch di sản – sinh thái", "Kinh tế số"], dung: 0 },
      { trang: 11, hoi: "Năm 2022, khu vực nào chiếm tỉ trọng lớn nhất trong kinh tế Huế?",
        chon: ["Nông – lâm – thủy sản", "Công nghiệp – xây dựng", "Dịch vụ", "Các khoản còn lại"], dung: 2 },
      { trang: 11, hoi: "Booklet nhắc tới nông sản nào của Huế?",
        chon: ["Bưởi Thanh Trà", "Vải Thanh Hà", "Nho Ninh Thuận", "Xoài Cao Lãnh"], dung: 0 },
      { trang: 12, hoi: "Trong định hướng phát triển, Huế được gọi là thành phố gì?",
        chon: ["Thành phố hoa", "Thành phố Festival", "Thành phố cà phê", "Thành phố điện ảnh"], dung: 1 },
      { trang: 12, hoi: "Khu công nghiệp Phong Điền được định hướng phát triển ngành gì?",
        chon: ["Đóng tàu", "Điện khí, điện gió", "Lọc hóa dầu", "Hỗ trợ dệt may, chế biến sâu từ cát silicat"], dung: 3 }
    ],
    dungSai: [
      { trang: 10,
        dan: "Huế có hơn 650.000 lao động. Nghề nghiệp đang dịch chuyển sang công nghiệp hiện đại và các ngành kinh tế giá trị cao.",
        y: [
          { noi: "Ngoại ngữ và ứng dụng AI là những kỹ năng được ưu tiên.", dung: true },
          { noi: "Y tế và logistics thuộc nhóm dịch vụ chất lượng cao.", dung: true },
          { noi: "Đào tạo nghề ở Huế không gắn với nhu cầu của doanh nghiệp.", dung: false },
          { noi: "Năm 2026, số việc làm cần giải quyết là 1.800.", dung: false }
        ] },
      { trang: 5,
        dan: "Hơn 100 năm qua, cầu Trường Tiền là công trình giao thông huyết mạch, gắn liền với vẻ đẹp thơ mộng của xứ Huế.",
        y: [
          { noi: "Cầu đã đổi tên 4 lần.", dung: true },
          { noi: "Cầu từng gãy sập vì bão lũ, chiến tranh rồi được trùng tu.", dung: true },
          { noi: "“Tràng Tiền” là cách đọc trại từ “Trường Tiền”.", dung: true },
          { noi: "Xưởng đúc tiền của triều Nguyễn nằm ở phía bờ Nam, gần chân cầu.", dung: false }
        ] }
    ]
  },

  /* ===================== CUỐN 2: ĐỊA LÝ – KINH TẾ, ĐỀ 4 ===================== */
  {
    id: "dlkt-4", sach: "dlkt", so: 4,
    tracNghiem: [
      { trang: 4, hoi: "Sông Hương khác đa số sông miền Trung ở điểm nào?",
        chon: ["Không chảy thẳng ra biển mà quanh co nhiều khúc", "Chảy ngược từ biển lên núi", "Cạn nước quanh năm", "Không có nhánh nào"], dung: 0 },
      { trang: 5, hoi: "Ở phía bờ Nam, cầu Trường Tiền nối với đường nào?",
        chon: ["Đường Trần Hưng Đạo", "Đường Kim Long", "Đường Bùi Thị Xuân", "Đường Lê Lợi"], dung: 3 },
      { trang: 6, hoi: "Cầu ngói Thanh Toàn rộng bao nhiêu?",
        chon: ["4,2 mét", "5,82 mét", "6,2 mét", "18,75 mét"], dung: 1 },
      { trang: 7, hoi: "Có đủ núi, đồi, đồng bằng ven biển và biển đảo, Huế thuận lợi hình thành cơ cấu kinh tế nào?",
        chon: ["Chuyên trồng lúa nước", "Chuyên đánh bắt xa bờ", "Nông – lâm – thủy sản kết hợp", "Chuyên khai khoáng"], dung: 2 },
      { trang: 7, hoi: "Ngoài Sao la, rừng núi phía Tây Huế còn có loài thú cực kỳ quý hiếm nào được booklet nhắc tới?",
        chon: ["Hổ Đông Dương", "Mang lớn", "Tê giác một sừng", "Voi châu Á"], dung: 1 },
      { trang: 9, hoi: "Lực lượng lao động Huế có thế mạnh về lĩnh vực nào?",
        chon: ["Giáo dục – y tế", "Khai khoáng", "Hàng không", "Đóng tàu"], dung: 0 },
      { trang: 9, hoi: "Nhóm nào gồm các khu công nghiệp của Huế được nhắc tới trong booklet?",
        chon: ["Dung Quất, Chu Lai, Phú Bài", "Hòa Khánh, Phong Điền, Vũng Áng", "Chân Mây – Lăng Cô, Nghi Sơn, Dung Quất", "Chân Mây – Lăng Cô, Phú Bài, Phong Điền"], dung: 3 },
      { trang: 10, hoi: "Năm 2026, Huế cần giải quyết bao nhiêu việc làm?",
        chon: ["8.000", "10.000", "18.000", "65.000"], dung: 2 },
      { trang: 10, hoi: "Trong booklet, Kim Long Motor được xếp vào nhóm nào?",
        chon: ["Công nghiệp chế biến – chế tạo, công nghệ cao", "Du lịch di sản – sinh thái", "Nông nghiệp thuần túy", "Dịch vụ y tế"], dung: 0 },
      { trang: 11, hoi: "Năm 2022, GRDP của Huế tăng bao nhiêu phần trăm?",
        chon: ["5,68%", "6,5%", "8,56%", "10,6%"], dung: 2 },
      { trang: 12, hoi: "Khu kinh tế Chân Mây – Lăng Cô ưu tiên loại năng lượng nào?",
        chon: ["Nhiệt điện than", "Năng lượng sạch, tái tạo như điện khí, điện gió", "Thủy điện nhỏ", "Điện hạt nhân"], dung: 1 },
      { trang: 12, hoi: "So với năm 2025, cơ cấu kinh tế Huế năm 2030 giảm tỉ trọng ở khu vực nào?",
        chon: ["Khu vực III (dịch vụ)", "Khu vực II (công nghiệp – xây dựng)", "Cả ba khu vực", "Khu vực I (nông – lâm – thủy sản)"], dung: 3 }
    ],
    dungSai: [
      { trang: 11,
        dan: "Năm 2022, GRDP của Huế đạt khoảng 66,3 nghìn tỉ đồng, bình quân khoảng 57 triệu đồng/người, khá cao so với khu vực.",
        y: [
          { noi: "Nông – lâm – thủy sản chiếm hơn một phần ba cơ cấu kinh tế.", dung: false },
          { noi: "Dịch vụ chiếm gần một nửa cơ cấu kinh tế.", dung: true },
          { noi: "Công nghiệp – xây dựng được xem là động lực tăng trưởng chính.", dung: true },
          { noi: "Cơ cấu kinh tế chuyển dịch theo hướng công nghiệp hóa – hiện đại hóa với tốc độ rất nhanh.", dung: false }
        ] },
      { trang: 6,
        dan: "Cầu ngói Thanh Toàn do bà Trần Thị Đạo dày công xây dựng, đến nay vẫn nằm giữa làng Thanh Thủy Chánh.",
        y: [
          { noi: "Cầu vừa để đi lại, vừa là nơi nghỉ chân cho người dân và khách qua đường.", dung: true },
          { noi: "Cầu đã qua năm lần tu sửa.", dung: true },
          { noi: "Lần tu sửa gần nhất là năm 1991.", dung: false },
          { noi: "Sau các lần tu sửa, cầu không còn giữ được giá trị nghệ thuật.", dung: false }
        ] }
    ]
  },

  /* ===================== CUỐN 2: ĐỊA LÝ – KINH TẾ, ĐỀ 5 ===================== */
  {
    id: "dlkt-5", sach: "dlkt", so: 5,
    tracNghiem: [
      { trang: 4, hoi: "Với đời sống người dân, sông Hương mang lại điều gì?",
        chon: ["Nguồn nước, giao thông, sinh kế", "Than đá, quặng sắt", "Điện gió, điện mặt trời", "Muối biển"], dung: 0 },
      { trang: 5, hoi: "Hơn 100 năm qua, cầu Trường Tiền bị gãy sập mấy lần?",
        chon: ["1 lần", "2 lần", "3 lần", "4 lần"], dung: 2 },
      { trang: 6, hoi: "Mỗi dịp Tết, hai dãy bục gỗ dọc cầu ngói Thanh Toàn thành nơi diễn ra hoạt động nào?",
        chon: ["Đấu vật", "Hô bài chòi", "Thả diều", "Đua thuyền"], dung: 1 },
      { trang: 7, hoi: "Khí hậu nhiệt đới ẩm gió mùa giúp nông nghiệp Huế như thế nào?",
        chon: ["Không lo bão, áp thấp", "Chỉ cần làm một vụ mỗi năm", "Trồng được cây xứ lạnh quanh năm", "Đa dạng cây trồng, mùa vụ"], dung: 3 },
      { trang: 9, hoi: "Dưới ảnh Ngọ Môn, booklet ghi mốc UNESCO năm nào?",
        chon: ["1993", "1999", "2003", "2010"], dung: 0 },
      { trang: 9, hoi: "Ý nào không nằm trong phần “Nền tảng bền vững” của booklet?",
        chon: ["Bảo tồn di sản", "Bảo vệ môi trường", "Phát triển du lịch", "Khai thác dầu mỏ"], dung: 3 },
      { trang: 10, hoi: "Thị trường lao động Huế ưu tiên người có kỹ năng nào?",
        chon: ["Đánh máy chữ", "Kỹ năng số, ứng dụng AI, ngoại ngữ", "Làm đồ thủ công bằng tay", "Chỉ cần sức khỏe tốt"], dung: 1 },
      { trang: 11, hoi: "Năm 2022, GRDP của Huế khoảng bao nhiêu?",
        chon: ["6,6 nghìn tỉ đồng", "34,6 nghìn tỉ đồng", "66,3 nghìn tỉ đồng", "663 nghìn tỉ đồng"], dung: 2 },
      { trang: 11, hoi: "Cảng Chân Mây là cửa ngõ của tuyến nào?",
        chon: ["Hành lang Kinh tế Đông – Tây", "Đường Hồ Chí Minh", "Tuyến đường sắt xuyên Á", "Hành lang Bắc – Nam"], dung: 0 },
      { trang: 11, hoi: "IOC Huế gắn với hoạt động nào?",
        chon: ["Bảo tồn lăng tẩm", "Trồng cam Nam Đông", "Sản xuất men frit", "Đô thị thông minh"], dung: 3 },
      { trang: 12, hoi: "Huế định hướng thành trung tâm lớn của Đông Nam Á về những lĩnh vực nào?",
        chon: ["Khai thác mỏ, luyện kim", "Văn hóa, du lịch, y tế chuyên sâu", "Sản xuất lúa gạo", "Tài chính, ngân hàng"], dung: 1 },
      { trang: 12, hoi: "Booklet gọi Huế trong tương lai là “xứ sở của…” điều gì?",
        chon: ["Sương mù", "Hoa anh đào", "Hạnh phúc", "Cối xay gió"], dung: 2 }
    ],
    dungSai: [
      { trang: 12,
        dan: "Huế định hướng trở thành đô thị di sản đặc trưng của Việt Nam, với tuyến công nghiệp xanh – hiện đại gồm Phong Điền, Phú Bài và Chân Mây – Lăng Cô.",
        y: [
          { noi: "Đến năm 2030, khu vực dịch vụ (KV III) tăng tỉ trọng so với năm 2025.", dung: true },
          { noi: "Nông – lâm – thủy sản (KV I) là khu vực tăng tỉ trọng mạnh nhất.", dung: false },
          { noi: "Định hướng này không nhắc tới thích ứng biến đổi khí hậu.", dung: false },
          { noi: "Giai đoạn 2026–2030, mức tăng trưởng bình quân đặt ra là 9,5–10,5%/năm.", dung: true }
        ] },
      { trang: 7,
        dan: "Nằm ngay vĩ tuyến 16° Bắc, Huế là nơi giao thoa giữa hai luồng sinh vật Bắc và Nam. Rừng núi phía Tây có dãy Trường Sơn và Bạch Mã.",
        y: [
          { noi: "Rừng núi phía Tây Huế là nơi sinh sống của Sao la.", dung: true },
          { noi: "Huế giáp biển Đông, thềm lục địa hẹp và sâu.", dung: true },
          { noi: "Huế không có điều kiện xây cảng nước sâu.", dung: false },
          { noi: "Thời tiết Huế ổn định quanh năm, ít thất thường.", dung: false }
        ] }
    ]
  }
];
