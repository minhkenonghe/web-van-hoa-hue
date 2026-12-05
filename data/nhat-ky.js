/* ===== Nhật ký trải nghiệm đã duyệt =====
   Chỉ đưa vào đây những bài nhóm đã đọc và duyệt.

   Thêm một bài mới:
   1. Chép nguyên một khối { ... } bên dưới, dán lên ĐẦU danh sách (bài mới nhất đứng đầu).
   2. Đổi id thành số tiếp theo: nk-02, nk-03...
   3. Ảnh nén nhỏ (dưới 300KB), đặt tên theo id (nk-02-1.jpg, nk-02-2.jpg...)
      rồi bỏ vào thư mục assets/images/nhat-ky/
   4. Mỗi đoạn văn cách nhau bằng \n
   5. Chỉ ghi họ tên người viết. Không ghi năm sinh, lớp, số điện thoại.
   6. Bản đồ: nếu maDiaDanh trùng id một cờ đỏ trong data/dia-danh.js thì bài gộp vào cờ đỏ đó.
      Không trùng thì bài thành một cờ tím, cắm ở toaDo [vĩ độ, kinh độ] (lấy trên Google Maps).
*/

// Đường dẫn Google Form để gửi nhật ký. Mọi nút "Gửi nhật ký" trên web dùng chung link này.
window.NHAT_KY_FORM = "https://forms.gle/MJhYevYSh9cfWcrH9";

window.NHAT_KY = [
  {
    id: "nk-01",
    mau: true,                                      // bài mẫu của nhóm
    nguoiViet: "Lê Đức Quân - Nguyễn Minh Anh",     // nhiều người thì cách nhau bằng " - "
    diaDanh: "Nghĩa trang Liệt sĩ Thành phố Huế",
    maDiaDanh: "nghia-trang-liet-si-tp-hue",        // gắn vào cờ trên bản đồ
    toaDo: [16.42625, 107.59064],                   // vị trí cờ tím (theo Google Maps)
    ngay: "2/9/2026",                               // ngày/tháng/năm
    noiDung:
      "Chiều cuối tháng Tám, hai đứa mình mặc áo xanh Đoàn, đeo balo đựng đồ quay ghé Nghĩa trang Liệt sĩ Thành phố Huế để ghi hình cho video dịp 2/9/2026. Tụi mình bấm máy từ lối đi lát gạch thẳng tắp dẫn vào đài tưởng niệm, hai bên rợp bóng thông cao, cờ phướn và hai luống hoa nở rộ. Không gian trên đồi rất yên tĩnh, chỉ nghe tiếng gió qua tán cây nên hai đứa tự động nói khẽ hẳn lại.\n" +
      "Quay xong cảnh đi bộ, tụi mình men ra khu vực các phần mộ nằm thoai thoải trên sườn đồi. Hai đứa chia nhau châm hương, ngồi xuống cắm cẩn thận vào từng bát nhang bên cạnh những lọ hoa sen hồng. Lúc bàn nhau viết lời dẫn nối câu chuyện 2/9 với dấu mốc 23/8/1945 của Huế, mọi thứ tự nhiên dễ hình dung hơn hẳn. Chuyến đi gọn nhẹ vậy thôi nhưng mang về được nhiều thước phim chân thật.",
    // Ảnh: src là đường dẫn, moTa là câu mô tả ảnh (cho người khiếm thị và khi ảnh lỗi)
    anh: [
      { src: "assets/images/nhat-ky/nk-01-1.jpg", moTa: "Cụm tượng ba người bằng đá trắng, chim bồ câu đậu trên đầu tượng và bay phía trên" },
      { src: "assets/images/nhat-ky/nk-01-2.jpg", moTa: "Hai bạn mặc áo xanh Đoàn đi trên lối lát gạch, hai bên là luống hoa và cờ phướn" },
      { src: "assets/images/nhat-ky/nk-01-3.jpg", moTa: "Hai bạn áo xanh ngồi thắp hương bên các phần mộ trên sườn đồi" }
    ]
  }
];
