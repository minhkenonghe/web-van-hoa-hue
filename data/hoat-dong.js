/* ===== Hoạt động của nhóm: bài đăng trên fanpage, hiện ngay dưới banner trang chủ =====
   Trang chủ hiện 5 bài mới nhất: bài mới nhất nằm khung to, 4 bài trước xếp bên cạnh.

   Thêm một bài: chép một khối { ... } xuống CUỐI danh sách (bài mới để dưới cùng) rồi sửa:
   - id:      hd-06, hd-07... (không trùng)
   - loai:    "anh" (bài ảnh) hoặc "video"
   - nhan:    nhãn nhỏ trên thẻ, ví dụ "Sự kiện", "Thông báo". Bỏ trống thì hiện "Ảnh" hoặc "Video"
   - ngay:    ngày đăng, dạng ngày/tháng/năm
   - tieuDe:  tên bài, viết thường cho dễ đọc
   - anh:     ảnh lớn (xem chi tiết), dưới 300KB.  anhNho: ảnh nhỏ cho thẻ, khoảng 70KB, rộng 640px.
              Bài video thì dùng một khung hình của video làm ảnh.
   - moTaAnh: mô tả ảnh cho người không xem được hình
   - video:   (chỉ bài video) link video/reel trên Facebook.  thoiLuong: "3:16"
   - link:    link bài trên Facebook
   - nut:     (tùy chọn) nút riêng, ví dụ đăng ký. hanCuoi: sau ngày này nút tự ẩn.
   - noiDung: chữ của bài, mỗi đoạn một dòng. Link trong chữ tự bấm được.
*/

window.FANPAGE = "https://www.facebook.com/profile.php?id=61584367916503";

window.HOAT_DONG = [
  {
    id: "hd-01",
    loai: "anh",
    nhan: "Giới thiệu",
    ngay: "25/8/2026",
    tieuDe: "Hành trình mới",
    anh: "assets/images/hoat-dong/hd-01.jpg",
    anhNho: "assets/images/hoat-dong/hd-01-nho.jpg",
    moTaAnh: "Ảnh đại diện mới của fanpage: chữ “Mình kể nớ nghe”, ngôi sao vàng, hai bạn nhỏ và chú hổ",
    link: "https://www.facebook.com/permalink.php?story_fbid=122137930809145597&id=61584367916503",
    noiDung: `Có bao giờ bạn tự hỏi, giữa một Huế đã quá đỗi thân quen, còn bao nhiêu câu chuyện vẫn đang chờ được kể?
Có những điều đã ở đây từ rất lâu, lặng lẽ đi qua năm tháng. Phía sau mỗi nếp nhà, mỗi món ăn, mỗi tiếng gọi thân thương hay một dòng Hương phẳng lặng đều là cả một lớp ký ức, văn hóa và câu chuyện của một vùng đất...
Từ “Dấu Vân Tay”, chúng mình được tiếp nhận một ngọn lửa của niềm cảm hứng, để rồi từ những điều đã được gieo xuống, tiếp tục mở ra một hướng đi mới, với một màu sắc mới, một cách kể mới và một tình yêu vẫn dành cho những giá trị rất đỗi thân thương. Và lần này, ngọn lửa ấy được viết tiếp bởi “Mình Kể Nớ Nghe”.
Không chỉ là một cái tên, đó là lời mở đầu cho hành trình chúng mình muốn dùng tiếng nói của người trẻ để nhìn Huế theo một cách gần gũi và sống động hơn. Bởi tụi mình tin rằng, văn hóa không chỉ thuộc về những trang sách hay những bài học được ghi nhớ rồi khép lại.
Văn hóa có thể bắt đầu từ một điều rất nhỏ: một lần tò mò về nguồn gốc của món ăn mình vẫn thường ăn, một lần để ý đến câu nói ông bà vẫn hay dùng, một lần nhìn lại một phong tục tưởng chừng quen thuộc và tự hỏi: “Vì sao?” Từ những câu hỏi rất nhỏ ấy, những giá trị tưởng như xa xôi bỗng trở nên gần gũi hơn, không chỉ để biết, mà để hiểu, để thương và để tự hào về nơi mình đang sống. Vậy nên, “Mình Kể Nớ Nghe” sẽ kể về Huế bằng một cách trẻ hơn, xúc cảm hơn, gần gũi hơn.
Kể những điều xưa bằng hơi thở của hôm nay.
Kể những giá trị truyền thống bằng những câu chuyện mà người trẻ có thể chạm vào, nhìn thấy và tìm thấy chính mình trong đó. Để những bài học về quê hương không chỉ nằm lại trên trang giấy, mà có thể bước ra ngoài đời sống, trở thành những điều thật gần, thật quen và thật đáng nhớ.
Mình Kể Nớ Nghe - chuyện Huế, chuyện mình, chuyện của những điều tưởng đã quá quen mà đôi khi ta đã đi quá nhanh, vô tình bỏ lỡ ở phía sau..
Một cái tên mới.
Một hành trình mới.
Và những câu chuyện về Huế.
Ở con đường sắp tới, hãy để MÌNH KỂ NỚ NGHE nha!`
  },
  {
    id: "hd-02",
    loai: "anh",
    nhan: "Khoảnh khắc",
    ngay: "31/8/2026",
    tieuDe: "Hình ảnh đẹp về tuổi trẻ Huế",
    anh: "assets/images/hoat-dong/hd-02.jpg",
    anhNho: "assets/images/hoat-dong/hd-02-nho.jpg",
    moTaAnh: "Hai em nhỏ mặc áo cờ đỏ sao vàng, cầm hoa cúc vàng giữa các hàng mộ liệt sĩ",
    link: "https://www.facebook.com/permalink.php?story_fbid=pfbid02KuuwRAQk1kEoZrQwSjZyDbTMDvCJueK6u4LrApYgw38ozEb2iJqCTedYz2GTsvtcl&id=61584367916503",
    noiDung: `"Dưới chân là lịch sử, trên tay là hy vọng, và trong tim là Tổ quốc."
Giữa hàng hàng lớp lớp các ngôi mộ liệt sĩ anh dũng, sự xuất hiện của hai thiên thần nhỏ trong trang phục cờ đỏ sao vàng như một nốt nhạc trong trẻo và ấm áp. Bó hoa cúc vàng rực rỡ và nén nhang thơm không chỉ là tấm lòng tri ân, mà còn là biểu tượng của tuổi trẻ, sự sống mới đang nở hoa trên nền móng của sự hy sinh.
Nhìn các em nhỏ, lòng tự nhiên thấy dâng lên một niềm tự hào kì lạ, sự sung sướng một cách không hiểu nổi. Đó cho ta thấy sự tiếp nối và niềm hy vọng về một thế hệ tương lai biết trân trọng quá khứ, biết ơn những gì đã có.
Và MÌNH KỂ NỚ NGHE sẽ có một dự án đặc biệt dành tặng ngày Quốc khánh 2/9, chứa đựng những rung động đẹp đẽ nhất của tuổi trẻ cố đô!
DROP SOON FOR 2/9.
HÃY ĐÓN XEM VÀO 02.09.2026!`
  },
  {
    id: "hd-03",
    loai: "video",
    nhan: "Video",
    ngay: "2/9/2026",
    tieuDe: "Mừng Đại lễ Quốc khánh 2/9",
    anh: "assets/images/hoat-dong/hd-03.jpg",
    anhNho: "assets/images/hoat-dong/hd-03-nho.jpg",
    moTaAnh: "Khung hình đầu video: hai em nhỏ tại nghĩa trang liệt sĩ",
    video: "https://www.facebook.com/reel/4320958951501368",
    thoiLuong: "3:16",
    link: "https://www.facebook.com/reel/4320958951501368",
    noiDung: `Tuổi trẻ tụi mình ngộ lắm, ôm cả đống ước mơ nhưng cái nào cũng dở dang. Đi được vài bước lại sợ: sợ thất bại, sợ chọn sai, sợ tương lai mịt mờ, sợ mình chẳng làm nên trò trống gì cả.
Nhưng hôm nay, thử ngước nhìn sắc cờ đỏ rợp kín phố phường, nhìn bầu trời bình yên này xem. Nớ có nhận ra không: Được ngồi đây để loay hoay, được quyền trăn trở cho những điều dang dở của bản thân… thực chất đã là một đặc ân quá lớn?
Từng có một thế hệ thanh niên tuổi mười tám, đôi mươi cũng nhiều hoài bão lắm. Nhưng họ phải cất lại mọi ước mơ riêng, xếp lại những dang dở của đời mình, chỉ để đổi lấy cho chúng ta hai chữ “Hòa bình”. Độc lập hôm nay không chỉ là không còn tiếng súng, mà là tụi mình được quyền tự do chọn cách sống, tự do ước mơ và thử sai.
Nên là, đừng sợ nữa nớ ơi. Những ước mơ còn dở dang đó, cứ can đảm mà viết tiếp. Tụi mình đang được sống phần đời mà ngàn vạn người ngày xưa từng khát khao đấy thôi!`
  },
  {
    id: "hd-04",
    loai: "anh",
    nhan: "Thông báo",
    ngay: "4/11/2026",
    tieuDe: "Chính thức mở đơn khảo sát",
    anh: "assets/images/hoat-dong/hd-04.jpg",
    anhNho: "assets/images/hoat-dong/hd-04-nho.jpg",
    moTaAnh: "Ảnh minh họa “Mở đơn khảo sát” với chú hổ của nhóm",
    link: "https://www.facebook.com/permalink.php?story_fbid=pfbid0X4YiUP6UKgFs2sbo3kwANvvCqe1BN8BMfh597djoeb2LgLrA2L5MyeAprP1KSjuLl&id=61584367916503",
    noiDung: `LINK ĐƠN ĐIỀN KHẢO SÁT: https://forms.gle/ojqEe8qjzPJzTWDCA
“Muốn hiểu một vùng đất, trước hết hãy lắng nghe những câu chuyện của vùng đất ấy.”
Giữa những bộn bề của bài vở và nhịp sống học đường, đôi khi tri thức địa phương vẫn chưa thực sự tìm được vị trí gần gũi trong lòng người học. Những câu chuyện về lịch sử, văn hóa, con người và quê hương dẫu hiện diện qua từng bài giảng, nhưng liệu chúng ta đã đủ thấu hiểu, hứng thú và cảm nhận được những giá trị ẩn sau đó?
Từ những trăn trở ấy, MÌNH KỂ NỚ NGHE chính thức mở đơn khảo sát dành cho các bạn học sinh THPT thuộc ba khối 10, 11 và 12, nhằm lắng nghe những suy nghĩ, trải nghiệm và mong muốn của các bạn trong quá trình tiếp cận với kiến thức bản địa.
Mỗi câu trả lời sẽ là một mảnh ghép quý giá, giúp chúng mình hiểu hơn về thực tế học tập, từ đó tìm kiếm những cách thức mới mẻ và thiết thực để đưa những giá trị quê hương đến gần hơn với học sinh.
Vì vậy, hãy dành một chút thời gian để hoàn thành khảo sát bằng chính những suy nghĩ chân thật nhất của bạn nhé! Đừng ngần ngại chia sẻ cả những điều bạn yêu thích, những điều còn băn khoăn hay những mong muốn chưa được nói thành lời.
Cùng MÌNH KỂ NỚ NGHE góp nhặt những góc nhìn nhỏ, viết tiếp câu chuyện lớn về tình yêu huế mộng huế mơ huế tình hí!`
  },
  {
    id: "hd-05",
    loai: "anh",
    nhan: "Sự kiện",
    ngay: "4/12/2026",
    tieuDe: "Chính thức mở workshop “Hồi Thanh”",
    anh: "assets/images/hoat-dong/hd-05.jpg",
    anhNho: "assets/images/hoat-dong/hd-05-nho.jpg",
    moTaAnh: "Poster thông báo mở workshop Hồi Thanh, ngày 12/12/2026, dành cho học sinh THPT Nguyễn Trường Tộ",
    link: "https://www.facebook.com/permalink.php?story_fbid=pfbid02QEmZih34Ubi1MMKeSrUAnuehxZroFuuJm99Q9BUN5XY2JAtNpQKHkPfFuzX6g8Wbl&id=61584367916503",
    nut: { chu: "Đăng ký tham gia", link: "https://forms.gle/sHCaZfuc2z79H1HFA", hanCuoi: "12/12/2026" },
    noiDung: `LINK ĐĂNG KÝ THAM GIA WORKSHOP: https://forms.gle/sHCaZfuc2z79H1HFA
Có những âm thanh đi qua năm tháng, chỉ cần khẽ chạm tai thôi là cả một vùng ký ức bỗng cựa mình thức giấc. Giữa nhịp sống vội vã hôm nay, tụi mình mang về một góc nhỏ bình yên để gói ghém lại những thanh âm mộc mạc nhất của tuổi thơ cố đô - nơi từng nhịp con ve ve giòn giã vang lên, từng tiếng trống lùng tùng rộn ràng nối dài niềm vui xưa cũ.
Không chỉ là ngắm nhìn hay nghe kể lại, tại Workshop "HỒI THANH", đến với buổi trải nghiệm bạn sẽ được tự tay lần giở từng nếp gấp, chạm vào chất liệu dân gian, tự tay làm nên món đồ chơi tuổi thơ mang dấu ấn của riêng mình và cảm nhận một xứ Huế thật gần, thật sâu lắng theo cách rất khác.
THÔNG TIN WORKSHOP "HỒI THANH":
Thời gian: Ngày 12/12/2026
Địa điểm: Trường THPT Nguyễn Trường Tộ
Đối tượng tham gia: Học sinh khối 10, 11, 12 THPT Nguyễn Trường Tộ
Lưu ý: Để đảm bảo chất lượng trải nghiệm và sự chỉn chu cho từng phần hướng dẫn, workshop CHỈ CÓ 10 SUẤT ĐĂNG KÝ.
Ai đang muốn "trốn" khỏi những bộn bề để về ôm trọn một chút thanh âm tuổi thơ thì nhanh tay chớp suất kẻo lỡ mất nha!!`
  }
];
