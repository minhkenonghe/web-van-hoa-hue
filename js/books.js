/*
  Dữ liệu 2 cuốn booklet.

  ẢNH TRANG SÁCH: xuất từ file PDF Canva của nhóm (ngày 5/12/2026).
  - Ảnh lớn: assets/booklet/<vhls|dlkt>/01.jpg, 02.jpg ... (rộng 900px, dưới 300KB)
  - Ảnh nhỏ cho dải xem nhanh: assets/booklet/<vhls|dlkt>/nho/01.jpg ...
  - 01.jpg là bìa trước, ảnh cuối là bìa sau. soTrangAnh = số ảnh.
  Khi sửa sách trong Canva: xuất lại PDF, nhờ Claude chuyển lại thành ảnh, giữ đúng tên file.

  SỐ TRANG: số in trên trang sách trùng với số thứ tự trang trong trình đọc.
  Trang 1 (lời nói đầu) là mặt sau của bìa, nằm bên trái; trang 2 (mục lục) bên phải.
  Mỗi bài 1 trang, "trang" là số in trên trang đó.

  Mã bài (ls-01, vh-03 ...) dùng trong đường dẫn mã QR. KHÔNG đổi sau khi in.
*/

window.BOOKS = {
  vhls: {
    ten: "Văn hóa – Lịch sử",
    cuon: "Cuốn 1",
    soTrangAnh: 17,
    mang: [
      { ma: "ls", ten: "Lịch sử", trang: 3 },
      { ma: "vh", ten: "Văn hóa", trang: 8 }
    ],
    bai: [
      { ma: "ls-01", ten: "Nguyễn Tri Phương", trang: 4 },
      { ma: "ls-02", ten: "Đặng Huy Trứ", trang: 5 },
      { ma: "ls-03", ten: "Ngày Cố đô giành chính quyền 23/8/1945", trang: 6 },
      { ma: "ls-04", ten: "Ngày giải phóng hoàn toàn Cố đô 26/3/1975", trang: 7 },
      { ma: "vh-01", ten: "Sự tích “Trả lại chén ngọc”", trang: 9 },
      { ma: "vh-02", ten: "Tranh dân gian làng Sình", trang: 10 },
      { ma: "vh-03", ten: "Vua Minh Mạng", trang: 11 },
      { ma: "vh-04", ten: "Đạm Phương Nữ Sử", trang: 12 }
    ],
    // Các trang khác hiện trong mục lục của trình đọc
    dau: [
      { ten: "Lời nói đầu", trang: 1 },
      { ten: "Mục lục", trang: 2 }
    ],
    cuoi: [
      { ten: "Nhật ký trải nghiệm", trang: 13 },
      { ten: "Trích nguồn hình ảnh", trang: 15 }
    ]
  },

  dlkt: {
    ten: "Địa lý – Kinh tế",
    cuon: "Cuốn 2",
    soTrangAnh: 17,
    mang: [
      { ma: "dl", ten: "Địa lý", trang: 3 },
      { ma: "kt", ten: "Kinh tế", trang: 8 }
    ],
    bai: [
      { ma: "dl-01", ten: "Sông Hương", trang: 4 },
      { ma: "dl-02", ten: "Cầu Trường Tiền", trang: 5 },
      { ma: "dl-03", ten: "Cầu ngói Thanh Toàn", trang: 6 },
      { ma: "dl-04", ten: "Vị trí địa lý và phạm vi lãnh thổ", trang: 7 },
      { ma: "kt-01", ten: "Các nguồn lực kinh tế – xã hội", trang: 9 },
      { ma: "kt-02", ten: "Nhu cầu và sự dịch chuyển nghề nghiệp", trang: 10 },
      { ma: "kt-03", ten: "Đặc điểm nền kinh tế Huế", trang: 11 },
      { ma: "kt-04", ten: "Định hướng phát triển kinh tế Huế", trang: 12 }
    ],
    dau: [
      { ten: "Lời nói đầu", trang: 1 },
      { ten: "Mục lục", trang: 2 }
    ],
    cuoi: [
      { ten: "Nhật ký trải nghiệm", trang: 13 },
      { ten: "Trích nguồn hình ảnh", trang: 15 }
    ]
  }
};
