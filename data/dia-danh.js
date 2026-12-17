/* ===== Địa danh trên bản đồ số (cờ đỏ của nhóm) =====
   Cờ tím (bài người dùng gửi) lấy từ data/nhat-ky.js, không ghi ở đây.

   Thêm một địa danh: chép nguyên một khối { ... } bên dưới rồi sửa từng dòng.
   - id:     tên không dấu, nối bằng gạch ngang. Dùng cho đường dẫn ban-do.html#id
   - ten:    tên hiện trên cờ và thẻ
   - chuDe:  chủ đề bài học gắn với nơi này (có thể để trống "")
   - diaChi: địa chỉ hiện trong thẻ
   - sach, bai: bài trong booklet có địa danh này (mã bài xem js/books.js). Thẻ thông tin hiện
                trang sách của bài đó, bấm vào thì mở booklet đúng trang
                (sach "vhls" là cuốn 1, "dlkt" là cuốn 2). Chưa gắn bài thì để bai: "".
   - toaDo:  [vĩ độ, kinh độ], lấy đúng ghim của địa danh trên Google Maps.
   - xem360: danh sách cảnh 360° (bấm ‹ › để chuyển cảnh). Mỗi cảnh: { ten: "tên chỗ đứng", nhung: '<iframe ...>' }
       Cách lấy mã nhúng: Google Maps trên máy tính → mở ảnh 360° → xoay tới góc đẹp nhất →
       Chia sẻ → Nhúng bản đồ → Sao chép HTML → dán nguyên đoạn <iframe ...> vào giữa hai dấu ' '.
       Ảnh có mũi tên dưới đất (Chế độ xem đường phố của Google) thì người xem đi tới lui được.
       Chưa có thì để xem360: []
   - anh:    (tùy chọn) ảnh tư liệu cho nơi chưa có 360°: { src: "assets/images/dia-danh/...jpg", moTa: "...", nguon: "..." }
             Chỉ dùng ảnh nhóm tự chụp hoặc ảnh có giấy phép cho dùng lại, ghi rõ nguồn.
             Không tải ảnh từ Google Maps về đưa lên web.
   - video:  (tùy chọn) video YouTube: { youtube: "mã 11 ký tự sau watch?v=", ten: "...", nguon: "tên kênh" }
             Ưu tiên kênh chính thống (đài truyền hình, Trung tâm Bảo tồn Di tích Cố đô Huế). Video chỉ nhúng, không tải về.
   - xuaNay: (tùy chọn) cặp ảnh xưa và nay chụp gần cùng một góc, người xem kéo vạch để so:
             { ten, xua: { src, nam }, nay: { src, nam }, tiLe: rộng chia cao, nguon }
             2 ảnh phải cắt cùng tỉ lệ và canh cho công trình nằm trùng nhau. Chỉ dùng ảnh có giấy phép, ghi đủ nguồn.

   Mã bài gắn ngày 6/12/2026 theo 2 file PDF booklet. Tọa độ lấy theo ghim Google Maps
   ngày 3/12/2026, có nơi lệch khá xa tọa độ trong danh sách cũ (Điện Hòn Chén, làng Sình, cầu ngói).
*/

window.DIA_DANH = [
  {
    id: "nha-tho-nguyen-tri-phuong",
    ten: "Nhà thờ và lăng mộ Nguyễn Tri Phương",
    chuDe: "Nguyễn Tri Phương (1800–1873)",
    diaChi: "Làng Đường Long, phường Phong Dinh, thị xã Phong Điền, TP. Huế",
    sach: "vhls", bai: "ls-01",          // cuốn 1, trang 4
    // Ghim đặt ở nhà thờ "Trung Hiếu tam công trung liệt" (chỗ có ảnh 360°).
    // Lăng tẩm Nguyễn Tri Phương cách đó khoảng 1,2 km, ghim Google Maps: [16.6728623, 107.3743861]
    toaDo: [16.6656166, 107.3836109],
    xem360: [
      { ten: "Nhà bia trong khu nhà thờ",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHFwWTI5MWdF!2m2!1d16.66551636046456!2d107.3839081257861!3f15!4f2!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' }
    ]
  },
  {
    id: "dien-hon-chen",
    ten: "Điện Hòn Chén (Huệ Nam Điện)",
    chuDe: "Sự tích \"Trả lại chén ngọc\"",
    diaChi: "Núi Ngọc Trản, làng Hải Cát, phường Kim Long, TP. Huế",
    sach: "vhls", bai: "vh-01",          // cuốn 1, trang 9: nguồn gốc tên Hòn Chén
    toaDo: [16.4219292, 107.5629688],
    xem360: [],                          // Google Maps chưa có ảnh 360° nào ở đây
    // Ảnh tư liệu có giấy phép cho dùng lại (tải ngày 3/12/2026, đã nén). Trang gốc của từng ảnh:
    // 01 commons.wikimedia.org/wiki/File:Điện_Hòn_Chén.jpg          02 commons.wikimedia.org/wiki/File:Điện_Hòn_Chén1.jpg
    // 03 flickr.com/photos/58791115@N05/5786079733                  04 flickr.com/photos/35044404@N05/4558576706
    // 05 flickr.com/photos/58791115@N05/5786077579                  06 flickr.com/photos/31444004@N00/1432943610
    // 07 commons.wikimedia.org/wiki/File:Le_Hoi_Dien_Hon_Chen_2012.jpg
    anh: [
      { src: "assets/images/dia-danh/hon-chen-01.jpg", moTa: "Khu vực Điện Hòn Chén nhìn từ sông Hương",
        nguon: "Ảnh: Lưu Ly, Wikimedia Commons (phạm vi công cộng)" },
      { src: "assets/images/dia-danh/hon-chen-02.jpg", moTa: "Chính điện Hòn Chén",
        nguon: "Ảnh: Lưu Ly, Wikimedia Commons (phạm vi công cộng)" },
      { src: "assets/images/dia-danh/hon-chen-03.jpg", moTa: "Một góc sân trong khu điện",
        nguon: "Ảnh: rockaroundtheglobe, Flickr (CC BY-NC 2.0)" },
      { src: "assets/images/dia-danh/hon-chen-04.jpg", moTa: "Mái điện trang trí hình rồng",
        nguon: "Ảnh: marhas1, Flickr (CC BY-NC 2.0)" },
      { src: "assets/images/dia-danh/hon-chen-05.jpg", moTa: "Bàn thờ trong điện",
        nguon: "Ảnh: rockaroundtheglobe, Flickr (CC BY-NC 2.0)" },
      { src: "assets/images/dia-danh/hon-chen-06.jpg", moTa: "Tượng hổ đặt trong khám thờ nhỏ",
        nguon: "Ảnh: cyborgwardt, Flickr (CC BY-NC-SA 2.0)" },
      { src: "assets/images/dia-danh/hon-chen-07.jpg", moTa: "Lễ hội Điện Huệ Nam tháng 8 năm 2012",
        nguon: "Ảnh: Lưu Ly, Wikimedia Commons (phạm vi công cộng)" },
      // 08 commons.wikimedia.org/wiki/File:Le_hoi_2012_Dien_Hon_Chen.jpg (tải ngày 9/12/2026)
      { src: "assets/images/dia-danh/hon-chen-08.jpg", moTa: "Toàn cảnh núi Ngọc Trản và thuyền về dự lễ hội tháng 8 năm 2012",
        nguon: "Ảnh: Lưu Ly, Wikimedia Commons (CC BY 3.0)" }
    ],
    // Video nhúng từ YouTube (chọn ngày 9/12/2026, đều cho phép nhúng)
    video: [
      { youtube: "t2McLI9AsEU", ten: "Phóng sự: Linh thiêng Điện Hòn Chén", nguon: "HUẾ TV" },
      { youtube: "EJDdM8F05wc", ten: "Trang nghiêm Lễ hội Điện Huệ Nam", nguon: "Trung tâm Bảo tồn Di tích Cố đô Huế" },
      { youtube: "zHX2Ansisvc", ten: "Đặc sắc Lễ hội Điện Huệ Nam (Tạp chí Văn hóa – Du lịch, 19/4/2026)", nguon: "HUẾ TV" },
      { youtube: "6CCDD25x8cM", ten: "Rực rỡ sắc màu lễ hội Điện Huệ Nam", nguon: "Báo và Phát thanh, Truyền hình Huế" },
      { youtube: "m9RY6fQdiqU", ten: "Lễ hội Điện Huệ Nam là Di sản văn hóa phi vật thể quốc gia", nguon: "Báo và Phát thanh, Truyền hình Huế" }
    ]
  },
  {
    id: "lang-minh-mang",
    ten: "Lăng Minh Mạng (Hiếu Lăng)",
    chuDe: "Vua Minh Mạng (1791–1841)",
    diaChi: "Núi Cẩm Kê, ấp An Bằng, phường Kim Long, TP. Huế",
    sach: "vhls", bai: "vh-03",          // cuốn 1, trang 11
    toaDo: [16.3875386, 107.5702467],
    xem360: [
      { ten: "Sân bên trong khu lăng",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREU3c0RsUkE.!2m2!1d16.3875907!2d107.5706148!3f352!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' },
      { ten: "Lối đi qua hồ trong khu lăng",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ2N6OFAzTVE.!2m2!1d16.3877345!2d107.568234!3f102!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' }
    ],
    // Ảnh lấy trên Wikimedia Commons ngày 17/12/2026, đã cắt cho khớp góc. Trang gốc (commons.wikimedia.org/wiki/File:...):
    // Bi Đình xưa: Annam - Hué - Ensemble des cours et pagodes au tombeau de Minh-Mang.jpg · nay: 4.4 Hue-56 (35812031893).jpg
    // Minh Lâu xưa: AP0026-Sallet Environs de Hué, 1920 – Tombeau de Minh Mang – Portique et Temple.jpg
    // Minh Lâu nay: Kiến trúc Lăng Minh Mạng, tháng 3 năm 2021 (9).jpg
    xuaNay: [
      { ten: "Bi Đình, nhà bia trong lăng", tiLe: 1.59,
        xua: { src: "assets/images/dia-danh/xua-nay/bi-dinh-xua.jpg", nam: "Đầu thế kỷ 20" },
        nay: { src: "assets/images/dia-danh/xua-nay/bi-dinh-nay.jpg", nam: "2017" },
        nguon: "Ảnh xưa: bưu ảnh thời Pháp thuộc (phạm vi công cộng). Ảnh nay: Esmée Winnubst (CC BY 2.0). Wikimedia Commons, đã cắt cho khớp góc." },
      { ten: "Minh Lâu nhìn qua phường môn", tiLe: 0.724,
        xua: { src: "assets/images/dia-danh/xua-nay/minh-lau-xua.jpg", nam: "1920" },
        nay: { src: "assets/images/dia-danh/xua-nay/minh-lau-nay.jpg", nam: "2021" },
        nguon: "Ảnh xưa: sưu tập Sallet (phạm vi công cộng). Ảnh nay: Phương Huy (CC BY-SA 4.0). Wikimedia Commons, đã cắt cho khớp góc." }
    ]
  },
  {
    id: "lang-tranh-sinh",
    ten: "Làng tranh Sình (Lại Ân)",
    chuDe: "Tranh dân gian làng Sình",
    diaChi: "Làng Lại Ân, phường Dương Nỗ, TP. Huế",
    sach: "vhls", bai: "vh-02",          // cuốn 1, trang 10
    // Ghim đặt ở nhà nghệ nhân Kỳ Hữu Phước ("Tranh làng Sình - nghệ nhân Kỳ Hữu Phước" trên Google Maps)
    toaDo: [16.5225155, 107.5762058],
    xem360: [
      { ten: "Đường làng Lại Ân, trước nhà nghệ nhân Kỳ Hữu Phước",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sU3pRNeuk1SETykxRIVjUHQ!2m2!1d16.5224405!2d107.5762014!3f60!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' }
    ]
  },
  {
    id: "cau-ngoi-thanh-toan",
    ten: "Cầu ngói Thanh Toàn",
    chuDe: "",
    diaChi: "Làng Thanh Thủy Chánh, xã Thủy Thanh, thị xã Hương Thủy, TP. Huế",
    sach: "dlkt", bai: "dl-03",          // cuốn 2, trang 6
    toaDo: [16.4667294, 107.6426918],
    xem360: [
      { ten: "Lối vào đầu cầu",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzQ5ZWE0Unc.!2m2!1d16.4666543!2d107.6427733!3f15!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' }
    ]
  },
  {
    id: "song-huong-cau-trang-tien",
    ten: "Sông Hương (khu vực cầu Tràng Tiền)",
    chuDe: "Sông Hương",
    diaChi: "Đoạn sông Hương cạnh cầu Tràng Tiền (đường Lê Lợi – Trần Hưng Đạo), trung tâm TP. Huế",
    sach: "dlkt", bai: "dl-01",          // cuốn 2, trang 4
    toaDo: [16.46911, 107.5886005],     // ghim "Cầu Trường Tiền" trên Google Maps
    xem360: [
      { ten: "Nhìn từ trên cao xuống dòng sông",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSHENJQUJJaENyS1E0Mmo1M3ItS0JkX2tGQTdBa2Q.!2m2!1d16.46911!2d107.5886005!3f0!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' },
      { ten: "Trên cầu lúc lên đèn",
        nhung: '<iframe src="https://www.google.com/maps/embed?pb=!4v1796230887992!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQ0U0YlAtbXdF!2m2!1d16.4684484!2d107.5893199!3f330!4f0!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' }
    ],
    // Wikimedia Commons ngày 17/12/2026. Xưa: Annam - Hué - Pont Than-Thaï.jpg · nay: PERFUME RIVER HUE VIETNAM2.jpg
    xuaNay: [
      { ten: "Cầu Trường Tiền, hồi mới xây mang tên cầu Thành Thái", tiLe: 1.5,
        xua: { src: "assets/images/dia-danh/xua-nay/cau-truong-tien-xua.jpg", nam: "Đầu thế kỷ 20" },
        nay: { src: "assets/images/dia-danh/xua-nay/cau-truong-tien-nay.jpg", nam: "2010" },
        nguon: "Ảnh xưa: bưu ảnh thời Pháp thuộc (phạm vi công cộng). Ảnh nay: calflier001 (CC BY-SA 2.0). Wikimedia Commons, đã cắt cho khớp góc." }
    ]
  }
];
