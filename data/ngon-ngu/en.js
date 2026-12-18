/* ===== Bản dịch tiếng Anh (tải bởi js/ngon-ngu.js khi người xem chọn EN) =====
   - TU_DIEN: bên trái là chữ tiếng Việt đúng như trên web, bên phải là bản dịch.
     Sửa chữ tiếng Việt trên trang thì sửa luôn bên trái ở đây, không thì dòng đó sẽ hiện tiếng Việt.
   - MAU: những dòng có số, ngày, tên thay đổi được.
   - TOM_TAT: tóm tắt 16 bài học, hiện trong trình đọc sách. Chỉ viết điều có trong booklet.
   Cách dịch (sửa lại ngày 18/12/2026):
   - Dịch ý, không dịch từng chữ; câu tiếng Anh phải đọc tự nhiên.
   - Dùng tiếng Anh kiểu Mỹ cho thống nhất (color, center, meters, organization).
   - Tên riêng giữ tiếng Việt có dấu; địa danh kèm tên tiếng Anh thường dùng trong ngoặc, theo UNESCO
     và trang du lịch chính thức của Huế: Minh Mang Tomb, Hon Chen Temple, Thanh Toan Tile-Roofed Bridge...
   - Ngày viết kiểu Mỹ: December 12, 2026.
   Không dịch: nhật ký người viết gửi, bài fanpage, câu hỏi bài tập. */
(function () {
  const TU_DIEN = {
    /* ---------- Menu, chân trang (mọi trang) ---------- */
    "Trang chủ": "Home",
    "Dự án": "Project",
    "Nhật ký": "Journal",
    "Bản đồ số": "Map",
    "Bài tập": "Quizzes",
    "Đọc booklet": "Read booklets",
    "Mở menu": "Open menu",
    "Nghiên cứu rào cản, nhu cầu tiếp cận tri thức địa phương và xây dựng bộ học liệu tích hợp cho học sinh trung học phổ thông thành phố Huế":
      "A study of the barriers to and needs for accessing local knowledge, and the development of integrated learning materials for high school students in Huế City",
    "Nhắn qua Messenger ↗": "Message us on Messenger ↗",
    "Cuốn 1: Văn hóa – Lịch sử": "Booklet 1: Culture & History",
    "Cuốn 2: Địa lý – Kinh tế": "Booklet 2: Geography & Economy",
    "Khám phá": "Explore",
    "Nhật ký trải nghiệm": "Travel Journal",
    "Về dự án": "About the project",
    "Dự án nghiên cứu": "Research project",
    "Nhóm thực hiện": "Project team",
    "© 2026 Nhóm nghiên cứu THPT Nguyễn Trường Tộ, Huế.": "© 2026 Research team, Nguyễn Trường Tộ High School, Huế.",
    "Ngôn ngữ / Language": "Language",

    /* ---------- Trang chủ ---------- */
    "Mình Kể Nớ Nghe – Tri thức địa phương Huế": "Mình Kể Nớ Nghe – Local Knowledge of Huế",
    "Mình Kể Nớ Nghe – Dự án nghiên cứu khoa học xã hội hành vi, Trường THPT Nguyễn Trường Tộ, Huế. Đến với tớ, để thở nhịp cố đô.":
      "Mình Kể Nớ Nghe, a social and behavioral science research project at Nguyễn Trường Tộ High School, Huế. “Come with me and breathe in the rhythm of the old capital.”",
    "Fanpage Mình Kể Nớ Nghe - THPT Nguyễn Trường Tộ": "Mình Kể Nớ Nghe Fanpage – Nguyễn Trường Tộ High School",
    "Theo dõi ↗": "Follow ↗",
    "Bài trước": "Previous post",
    "Bài sau": "Next post",
    "Mới": "New",
    "Xem thêm": "See more",
    "Ảnh": "Photo",
    "Sự kiện": "Event",
    "Thông báo": "Announcement",
    "Giới thiệu": "About us",
    "Khoảnh khắc": "Moments",
    "Lời mở đầu": "Opening Letter",
    "“Có bao giờ bạn tự hỏi, giữa một Huế đã quá đỗi thân quen, còn bao nhiêu câu chuyện vẫn đang chờ được kể?”":
      "“Have you ever wondered how many stories are still waiting to be told in a Huế that feels so familiar?”",
    "Đọc lời mở đầu →": "Read the letter →",
    "Booklet điện tử": "Digital Booklets",
    "Mở booklet, lật từng trang sách": "Open a booklet, turn the pages",
    "khơi nguồn tri thức cố đô": "and unlock the knowledge of the old capital",
    "Hai cuốn booklet soạn theo chương trình giáo dục địa phương Huế. Bấm vào bìa là lật đọc liền, trên điện thoại cũng được.":
      "Two booklets written for Huế's local education curriculum. Tap a cover to start flipping through, even on your phone. The pages are in Vietnamese, and each lesson comes with a short English summary.",
    "Bìa Cuốn 1: Văn hóa – Lịch sử": "Cover of Booklet 1: Culture & History",
    "Bìa Cuốn 2: Địa lý – Kinh tế": "Cover of Booklet 2: Geography & Economy",
    "Văn hóa – Lịch sử": "Culture & History",
    "Địa lý – Kinh tế": "Geography & Economy",
    "Phải chăng xứ Huế trong bạn có lẽ chỉ toàn là một nét đẹp trầm mặc, cổ kính? Nhưng chắc chắn khi lật mở từng trang sách, bạn sẽ bắt gặp một Huế rất khác qua những lát cắt văn hóa và các câu chuyện mà đôi khi chúng ta vô tình bỏ qua. Không còn những dòng chữ khô khan, chúng mình lồng ghép nhiều góc nhìn thú vị để bạn tự khám phá xem tiền nhân đất Huế đã sống, nghĩ và tạo nên những dấu ấn bất ngờ như thế nào.":
      "Is the Huế you know only quiet, timeless beauty? Turn these pages and you will meet a very different Huế, through glimpses of culture and stories we often pass by without noticing. Instead of dry text, we weave in fresh perspectives so you can discover for yourself how the people of Huế's past lived, thought and left their surprising mark.",
    "Ẩn sau lớp vỏ ngoài nhẹ nhàng, chậm rãi, Huế dường như đang âm thầm chuyển mình bằng một nguồn nội lực rất riêng. Cuốn sổ nhỏ sẽ dẫn bạn đi từ những ưu ái của thiên nhiên đến bức tranh phát triển đầy sức sống của Thành phố Huế hôm nay. Thay vì những con số khô cứng, chúng mình kể lại mọi thứ thật gần gũi để bạn tự mình giải mã những tiềm năng ẩn giấu của mảnh đất Cố đô, và đôi khi là nhận ra chính năng lực của bản thân.":
      "Behind its gentle, unhurried surface, Huế is quietly transforming, driven by a strength all its own. This little book takes you from the gifts of nature to the vibrant picture of Huế City today. Rather than cold statistics, we tell the story in a down-to-earth way, so you can uncover the hidden potential of the old capital for yourself, and perhaps discover your own along the way.",
    "Đọc ngay →": "Read now →",
    "Đang cầm booklet bản in? Quét mã QR ở bìa sau là mở được ngay kệ sách này.": "Holding a printed copy? Scan the QR code on the back cover to come straight to this shelf.",
    "Tới lượt nớ kể mình nghe": "Now you tell, we listen",
    "Cùng chia sẻ từng dòng nhật ký và những hình ảnh thực địa tại địa danh mà bạn đã đến, để cái đẹp, cái hồn của cố đô hiện lên qua góc nhìn người con xứ Huế.":
      "Share your journal entries and photos from the places you've visited, so the beauty and soul of the old capital can shine through the eyes of Huế's own people.",
    "Gửi nhật ký của bạn ↗": "Submit your story ↗",
    "Xem tất cả nhật ký →": "See all entries →",
    "Những địa danh trong bài học": "Places in the Lessons",
    "Nhật ký trải nghiệm của bạn sẽ được chia sẻ trên hệ thống bản đồ số này": "Your travel journal entries will be shared on this digital map",
    "Bản đồ thu nhỏ các địa danh trong bài học": "Small map of the places in the lessons",
    "Đang tải bản đồ…": "Loading map…",
    "Địa danh trong bài học": "Places in the lessons",
    "Mở bản đồ số →": "Open the map →",
    "Chưa tải được bản đồ. Bấm “Mở bản đồ số” để xem.": "Couldn't load the map. Tap “Open the map” to view it.",

    /* ---------- Khung xem bài fanpage ---------- */
    "Đóng": "Close",
    "Ảnh trước": "Previous photo",
    "Ảnh sau": "Next photo",
    "Video không chạy? Xem trên Facebook ↗": "Video won't play? Watch it on Facebook ↗",
    "Mở bài trên Facebook ↗": "View on Facebook ↗",
    "‹ Bài mới hơn": "‹ Newer post",
    "Bài cũ hơn ›": "Older post ›",
    "Chuyển bài": "Browse posts",

    /* ---------- Trang Dự án: lời mở đầu (lời của nhóm, dịch sát ý) ---------- */
    "Dự án nghiên cứu – Mình Kể Nớ Nghe": "Research Project – Mình Kể Nớ Nghe",
    "HUẾ": "HUẾ",
    "Có bao giờ bạn tự hỏi, giữa một Huế đã quá đỗi thân quen, còn bao nhiêu câu chuyện vẫn đang chờ được kể?":
      "Have you ever wondered how many stories are still waiting to be told in a Huế that feels so familiar?",
    "Có những điều đã ở đây từ rất lâu, lặng lẽ đi qua năm tháng. Phía sau mỗi nếp nhà, mỗi món ăn, mỗi tiếng gọi thân thương hay một dòng Hương phẳng lặng đều là cả một lớp ký ức, văn hóa và câu chuyện của một vùng đất...":
      "Some things have been here for a very long time, quietly passing through the years. Behind every old house, every dish, every affectionate call, even the calm waters of the Perfume River, lie layers of memory, culture and stories of this land...",
    "“Mình Kể Nớ Nghe”": "“Mình Kể Nớ Nghe” (“I tell, you listen”)",
    "không chỉ là một cái tên, đó là lời mở đầu cho hành trình chúng mình muốn dùng tiếng nói của người trẻ để nhìn Huế theo một cách gần gũi và sống động hơn. Bởi tụi mình tin rằng, văn hóa không chỉ thuộc về những trang sách hay những bài học được ghi nhớ rồi khép lại.":
      "is not just a name. It is the start of a journey in which we use the voices of young people to see Huế in a closer, more vivid way, because we believe culture does not live only in books, or in lessons we memorize and then put away.",
    "Văn hóa có thể bắt đầu từ một điều rất nhỏ: một lần tò mò về nguồn gốc của món ăn mình vẫn thường ăn, một lần để ý đến câu nói ông bà vẫn hay dùng, một lần nhìn lại một phong tục tưởng chừng quen thuộc và tự hỏi: “Vì sao?” Từ những câu hỏi rất nhỏ ấy, những giá trị tưởng như xa xôi bỗng trở nên gần gũi hơn, không chỉ để biết, mà để hiểu, để thương và để tự hào về nơi mình đang sống. Vậy nên, “Mình Kể Nớ Nghe” sẽ kể về Huế bằng một cách trẻ hơn, xúc cảm hơn, gần gũi hơn.":
      "Culture can begin with something very small: wondering where a dish you often eat comes from, noticing a saying your grandparents like to use, or taking a second look at a familiar custom and asking, “Why?” From small questions like these, values that once seemed distant suddenly feel close, not just to know, but to understand, to love and to be proud of the place we live. That is why “Mình Kể Nớ Nghe” tells the story of Huế in a younger, more heartfelt and more personal way.",
    "Kể những điều xưa bằng hơi thở của hôm nay.": "Telling old stories with the breath of today.",
    "Kể những giá trị truyền thống bằng những câu chuyện mà người trẻ có thể chạm vào, nhìn thấy và tìm thấy chính mình trong đó. Để những bài học về quê hương không chỉ nằm lại trên trang giấy, mà có thể bước ra ngoài đời sống, trở thành những điều thật gần, thật quen và thật đáng nhớ.":
      "Telling traditional values through stories that young people can touch, see and recognize themselves in, so that lessons about our homeland don't stay on the page, but step out into everyday life and become something close, familiar and truly memorable.",
    "- chuyện Huế, chuyện mình, chuyện của những điều tưởng đã quá quen mà đôi khi ta đã đi quá nhanh, vô tình bỏ lỡ ở phía sau..":
      "– stories of Huế, stories of us, stories of things so familiar that we sometimes rush past them and leave them behind without realizing...",
    "Một cái tên mới.": "A new name.",
    "Một hành trình mới.": "A new journey.",
    "Và những câu chuyện về Huế.": "And the stories of Huế.",

    /* ---------- Nhật ký ---------- */
    "Nhật ký trải nghiệm – Mình Kể Nớ Nghe": "Travel Journal – Mình Kể Nớ Nghe",
    "Nhóm đọc từng bài rồi mới đăng lên đây. Bài đăng chỉ ghi họ tên người viết, không ghi lớp hay số điện thoại. Form cần đăng nhập Google để tải ảnh lên.":
      "We read every entry before it goes up here. Posts show only the writer's name, never their class or phone number. You'll need to sign in with Google to upload photos through the form. Entries appear in the language they were written in.",
    "Mở sổ đọc tiếp →": "Open the notebook →",
    "Trang này đang chờ bài của bạn": "This page is waiting for your story",
    "Chụp vài tấm ảnh, viết khoảng 150 chữ rồi gửi cho nhóm qua form.": "Snap a few photos, write about 150 words and send them to us through the form.",
    "Gửi nhật ký →": "Send your story →",
    "Đóng nhật ký": "Close the entry",
    "Ảnh chuyến đi": "Trip photos",
    "Nghĩa trang Liệt sĩ Thành phố Huế": "Nghĩa trang Liệt sĩ Thành phố Huế (Huế City Martyrs' Cemetery)",

    /* ---------- Trình đọc booklet ---------- */
    "✕ Đóng": "✕ Close",
    "Đóng sách": "Close the booklet",
    "☰ Mục lục": "☰ Contents",
    "Mục lục": "Contents",
    "Về bìa": "Back to the front cover",
    "Tới bìa sau": "Go to the back cover",
    "Trang trước": "Previous page",
    "Trang sau": "Next page",
    "Xem các trang": "Page thumbnails",
    "Phóng to": "Zoom in",
    "Thu nhỏ": "Zoom out",
    "Toàn màn hình": "Full screen",
    "Bìa": "Cover",
    "Bìa trước": "Front cover",
    "Bìa sau": "Back cover",
    "Mặt trong bìa sau": "Inside back cover",
    "Cuối sách": "End of booklet",
    "Lịch sử": "History",
    "Văn hóa": "Culture",
    "Địa lý": "Geography",
    "Kinh tế": "Economy",
    "Lời nói đầu": "Foreword",
    "Trích nguồn hình ảnh": "Image credits",
    "Trang sách. Vuốt ngang để lật trang, chụm 2 ngón để phóng to.": "Booklet page. Swipe sideways to turn the page; pinch with two fingers to zoom.",
    "Tóm tắt bài này": "This lesson in English",
    "Tóm tắt bài học": "Lesson summaries",
    "Mở tới trang bài học, tóm tắt của bài sẽ hiện ở đây.": "Turn to a lesson page to see its English summary here.",
    "Ngày Cố đô giành chính quyền 23/8/1945": "August 23, 1945: The Day Huế Seized Power",
    "Ngày giải phóng hoàn toàn Cố đô 26/3/1975": "March 26, 1975: The Day Huế Was Fully Liberated",
    "Sự tích “Trả lại chén ngọc”": "The Legend of the Returned Jade Cup",
    "Tranh dân gian làng Sình": "Sình Village Folk Paintings",
    "Vua Minh Mạng": "Emperor Minh Mạng",
    "Đạm Phương Nữ Sử": "Đạm Phương Nữ Sử",
    "Sông Hương": "The Perfume River (Sông Hương)",
    "Cầu Trường Tiền": "Trường Tiền Bridge",
    "Cầu ngói Thanh Toàn": "Thanh Toàn Tile-Roofed Bridge",
    "Vị trí địa lý và phạm vi lãnh thổ": "Location and Territory",
    "Các nguồn lực kinh tế – xã hội": "Socio-Economic Resources",
    "Nhu cầu và sự dịch chuyển nghề nghiệp": "Labor Demand and Changing Careers",
    "Đặc điểm nền kinh tế Huế": "Features of Huế's Economy",
    "Định hướng phát triển kinh tế Huế": "Directions for Huế's Economic Development",

    /* ---------- Bản đồ ---------- */
    "Bản đồ số – Mình Kể Nớ Nghe": "Map – Mình Kể Nớ Nghe",
    "Bản đồ số các địa danh Huế": "Digital map of places in Huế",
    "Bản đồ các địa danh": "Map of places",
    "Lọc cờ trên bản đồ": "Map filters",
    "Nền bản đồ": "Map style",
    "Tất cả": "All",
    "Địa danh": "Places",
    "Vệ tinh": "Satellite",
    "Bản đồ": "Street",
    "Tôi đang ở đâu": "Show my location",
    "Quay về hướng Bắc": "Reset to north",
    "Quay bản đồ về hướng Bắc": "Rotate the map back to north",
    "Bấm để đọc": "Tap to read",
    "Slide bài học đang cập nhật": "Lesson page coming soon",
    "Phiếu nhiệm vụ khám phá": "Field activity sheet",
    "Xem 360°": "360° view",
    "Xem ảnh": "Photos",
    "Xem ảnh tư liệu": "Photo gallery",
    "Xem video": "Videos",
    "Ảnh xưa và nay": "Then and Now",
    "Đọc trong booklet": "Read in the booklet",
    "Ảnh tư liệu của nơi này đang cập nhật.": "Photos of this place are coming soon.",
    "Đóng thẻ": "Close",
    "Cảnh trước": "Previous",
    "Cảnh sau": "Next",
    "Đang tải cảnh…": "Loading…",
    "Cảnh 360° trên Google Maps": "360° view on Google Maps",
    "Trang sách của địa danh": "Booklet page about this place",
    "Trang sách": "Booklet page",
    "Mở trang sách": "Show the booklet page",
    "Thu gọn trang sách": "Hide the booklet page",
    "Ảnh tư liệu": "Photo",
    "Ảnh 360°: Google Maps": "360° imagery: Google Maps",
    "Kéo vạch giữa ảnh để so xưa và nay": "Drag the slider to compare then and now",
    "Kéo để so ảnh xưa và ảnh nay": "Drag to compare the old and new photos",
    "Đầu thế kỷ 20": "Early 20th century",
    "Xưa và nay": "Then and Now",
    "Xưa nay": "Then & now",
    "Xưa": "Then",
    "Nay": "Now",
    "Bấm để so →": "Tap to compare →",
    "Mở ảnh xưa và nay": "Open the then-and-now photos",
    "Xem trọn ảnh xưa": "Show the old photo",
    "Xem trọn ảnh nay": "Show the new photo",
    "‹ Kéo qua lại để so ›": "‹ Drag to compare ›",
    "Trình duyệt này không hỗ trợ định vị.": "Your browser doesn't support location services.",
    "Đang tìm vị trí của bạn…": "Finding your location…",
    "Địa danh gần bạn nhất:": "Nearest place:",
    "Xem": "View",
    "Ẩn thông báo": "Dismiss",
    "Bạn chưa cho phép web dùng vị trí. Hãy bật định vị rồi bấm lại.": "Location access is turned off. Allow it and tap again.",
    "Chưa lấy được vị trí. Bạn thử lại ở chỗ thoáng hơn nhé.": "Couldn't find your location. Try again somewhere with a clearer view of the sky.",
    // Địa danh (data/dia-danh.js)
    "Nhà thờ và lăng mộ Nguyễn Tri Phương": "Nhà thờ Nguyễn Tri Phương (Nguyễn Tri Phương Memorial Shrine and Tomb)",
    "Nguyễn Tri Phương (1800–1873)": "General Nguyễn Tri Phương (1800–1873)",
    "Làng Đường Long, phường Phong Dinh, thị xã Phong Điền, TP. Huế": "Đường Long village, Phong Dinh ward, Phong Điền, Huế City",
    "Nhà bia trong khu nhà thờ": "The stele house in the shrine grounds",
    "Điện Hòn Chén (Huệ Nam Điện)": "Điện Hòn Chén (Hon Chen Temple)",
    "Sự tích \"Trả lại chén ngọc\"": "The legend of the returned jade cup",
    "Núi Ngọc Trản, làng Hải Cát, phường Kim Long, TP. Huế": "Ngọc Trản Mountain, Hải Cát village, Kim Long ward, Huế City",
    "Khu vực Điện Hòn Chén nhìn từ sông Hương": "Hòn Chén Temple seen from the Perfume River",
    "Chính điện Hòn Chén": "The main shrine hall",
    "Một góc sân trong khu điện": "A corner of the temple courtyard",
    "Mái điện trang trí hình rồng": "Dragons on the temple roof",
    "Bàn thờ trong điện": "The altar inside the temple",
    "Tượng hổ đặt trong khám thờ nhỏ": "A tiger statue in a small shrine",
    "Lễ hội Điện Huệ Nam tháng 8 năm 2012": "The Huệ Nam Temple Festival, August 2012",
    "Toàn cảnh núi Ngọc Trản và thuyền về dự lễ hội tháng 8 năm 2012": "Ngọc Trản Mountain and boats arriving for the festival, August 2012",
    "Phóng sự: Linh thiêng Điện Hòn Chén": "Report: The Sacred Hòn Chén Temple (in Vietnamese)",
    "Trang nghiêm Lễ hội Điện Huệ Nam": "The Solemn Huệ Nam Temple Festival (in Vietnamese)",
    "Đặc sắc Lễ hội Điện Huệ Nam (Tạp chí Văn hóa – Du lịch, 19/4/2026)": "Highlights of the Huệ Nam Temple Festival (Culture & Tourism Magazine, April 19, 2026; in Vietnamese)",
    "Rực rỡ sắc màu lễ hội Điện Huệ Nam": "The Colorful Huệ Nam Temple Festival (in Vietnamese)",
    "Lễ hội Điện Huệ Nam là Di sản văn hóa phi vật thể quốc gia": "The Huệ Nam Temple Festival, a National Intangible Cultural Heritage (in Vietnamese)",
    "Lăng Minh Mạng (Hiếu Lăng)": "Lăng Minh Mạng (Minh Mang Tomb)",
    "Vua Minh Mạng (1791–1841)": "Emperor Minh Mạng (1791–1841)",
    "Núi Cẩm Kê, ấp An Bằng, phường Kim Long, TP. Huế": "Cẩm Kê Mountain, An Bằng hamlet, Kim Long ward, Huế City",
    "Sân bên trong khu lăng": "The courtyard inside the tomb",
    "Lối đi qua hồ trong khu lăng": "The walkway across the lake",
    "Bi Đình, nhà bia trong lăng": "Bi Đình (Stele Pavilion)",
    "Minh Lâu nhìn qua phường môn": "Minh Lâu (Pavilion of Light) seen through the ceremonial gate",
    "Ảnh xưa: bưu ảnh thời Pháp thuộc (phạm vi công cộng). Ảnh nay: Esmée Winnubst (CC BY 2.0). Wikimedia Commons, đã cắt cho khớp góc.":
      "Old photo: French colonial-era postcard (public domain). New photo: Esmée Winnubst (CC BY 2.0). Via Wikimedia Commons, cropped to align.",
    "Ảnh xưa: sưu tập Sallet (phạm vi công cộng). Ảnh nay: Phương Huy (CC BY-SA 4.0). Wikimedia Commons, đã cắt cho khớp góc.":
      "Old photo: Sallet collection (public domain). New photo: Phương Huy (CC BY-SA 4.0). Via Wikimedia Commons, cropped to align.",
    "Làng tranh Sình (Lại Ân)": "Làng tranh Sình (Sinh Village, home of folk paintings)",
    "Làng Lại Ân, phường Dương Nỗ, TP. Huế": "Lại Ân village, Dương Nỗ ward, Huế City",
    "Đường làng Lại Ân, trước nhà nghệ nhân Kỳ Hữu Phước": "The village lane outside artisan Kỳ Hữu Phước's home",
    "Làng Thanh Thủy Chánh, xã Thủy Thanh, thị xã Hương Thủy, TP. Huế": "Thanh Thủy Chánh village, Thủy Thanh commune, Hương Thủy, Huế City",
    "Lối vào đầu cầu": "The bridge entrance",
    "Sông Hương (khu vực cầu Tràng Tiền)": "Sông Hương (Perfume River, near Trường Tiền Bridge)",
    "Đoạn sông Hương cạnh cầu Tràng Tiền (đường Lê Lợi – Trần Hưng Đạo), trung tâm TP. Huế": "The Perfume River beside Trường Tiền Bridge (Lê Lợi and Trần Hưng Đạo streets), central Huế",
    "Nhìn từ trên cao xuống dòng sông": "An aerial view of the river",
    "Trên cầu lúc lên đèn": "On the bridge as the lights come on",
    "Cầu Trường Tiền, hồi mới xây mang tên cầu Thành Thái": "Trường Tiền Bridge, originally named Thành Thái Bridge",
    "Ảnh xưa: bưu ảnh thời Pháp thuộc (phạm vi công cộng). Ảnh nay: calflier001 (CC BY-SA 2.0). Wikimedia Commons, đã cắt cho khớp góc.":
      "Old photo: French colonial-era postcard (public domain). New photo: calflier001 (CC BY-SA 2.0). Via Wikimedia Commons, cropped to align.",

    /* ---------- Bài tập ---------- */
    "Bài tập – Mình Kể Nớ Nghe": "Quizzes – Mình Kể Nớ Nghe",
    "Mỗi đề có 12 câu trắc nghiệm và 2 câu đúng sai, soạn theo nội dung booklet.": "Each quiz has 12 multiple-choice questions and 2 true/false questions based on the booklets. The questions are in Vietnamese.",
    "Làm bài →": "Start →",
    "← Chọn đề khác": "← All quizzes",
    "Chọn đề khác": "Choose another quiz",
    "Phần I. Trắc nghiệm": "Part I. Multiple Choice",
    "Phần II. Đúng sai": "Part II. True or False",
    "Chọn Đúng hoặc Sai cho mỗi ý.": "Mark each statement True or False.",
    "Đúng": "True",
    "Sai": "False",
    "Nộp bài": "Submit",
    "Kết quả": "Your results",
    "câu trắc nghiệm đúng": "multiple-choice answers correct",
    "Đáp án đúng tô xanh, câu chọn sai tô đỏ.": "Correct answers are shown in green, wrong choices in red.",
    "Làm lại": "Try again",

    /* ---------- Trang đang xây dựng ---------- */
    "Khảo sát": "Survey",
    "Góp ý để nhóm làm booklet tốt hơn.": "Help us make the booklets better.",
    "Làm nhiệm vụ khám phá ngay trên điện thoại.": "Complete field activities right on your phone.",
    "Trang này đang được xây dựng.": "This page is under construction.",
    "← Về trang chủ": "← Back to home",

    /* ---------- Khung chat ---------- */
    "Mở khung hỏi đáp": "Open the help chat",
    "Đóng khung hỏi đáp": "Close the help chat",
    "Hỏi đáp": "Help chat",
    "Trả lời tự động": "Automated replies",
    "Gõ câu hỏi của bạn": "Type your question",
    "Gửi": "Send",
    "Nhắn quản trị viên ↗": "Message the admin ↗",
    "Gọi 0764 432 610": "Call 0764 432 610"
  };

  /* ---------- Dòng có số, ngày, tên ---------- */
  const THANG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const ngay = (d, m, y) => `${THANG[m - 1]} ${+d}, ${y}`;
  const tu = (s) => TU_DIEN[s] || s;
  const nguon = (s) => s.replace("(phạm vi công cộng)", "(public domain)")
    .replace("Trung tâm Bảo tồn Di tích Cố đô Huế", "Hue Monuments Conservation Center")
    .replace("Báo và Phát thanh, Truyền hình Huế", "Huế Newspaper, Radio and Television");
  const so = (s) => s.replace(",", "."); // 1,2 km → 1.2 km
  const MAU = [
    [/^Cập nhật (\d+) tháng (\d+), (\d+)$/, (_, d, m, y) => "Updated " + ngay(d, m, y)],
    [/^(\d+) tháng (\d+), (\d+)$/, (_, d, m, y) => ngay(d, m, y)],
    [/^Huế, ngày (\d+) tháng (\d+) năm (\d+)$/, (_, d, m, y) => "Huế, " + ngay(d, m, y)],
    [/^Xem bài (\d+)$/, "Show post $1"],
    [/^Ảnh (\d+)$/, "Photo $1"],
    [/^Ảnh (\d+) tại (.+)$/, (_, n, x) => `Photo ${n} at ${tu(x)}`],
    [/^Mở nhật ký tại (.+) của (.+)$/, (_, x, t) => `Open the entry about ${tu(x)} by ${t}`],
    // Booklet
    [/^Cuốn (\d)$/, "Booklet $1"],
    [/^Trang ([\d–]+)$/, "Page $1"],
    [/^Trang ([\d–]+) \/ (\d+)$/, "Page $1 of $2"],
    [/^Bìa trước (Cuốn \d: .+)$/, (_, x) => "Front cover of " + tu(x)],
    [/^Bìa sau Cuốn (\d)$/, "Back cover of Booklet $1"],
    [/^Cuốn (\d), trang (\d+)(?:: (.+))?$/, (_, c, t, x) => `Booklet ${c}, page ${t}${x ? ": " + tu(x) : ""}`],
    [/^Đọc bài (.+) trong booklet$/, (_, x) => `Read “${tu(x)}” in the booklet`],
    // Bản đồ
    [/^(\| )?Ảnh vệ tinh © (.+)$/, "$1Satellite imagery © $2"],
    [/^(\| )?Bản đồ © (.+) và cộng đồng GIS$/, "$1Map © $2 and the GIS user community"],
    [/^\((\d+) cảnh\)$/, "($1 views)"],
    [/^\((\d+) ảnh\)$/, "($1 photos)"],
    [/^(\d+) cặp ảnh →$/, "$1 pairs →"],
    [/^Nhật ký tại đây \((\d+)\)$/, "Journal entries from here ($1)"],
    [/^(\d+) bức thư$/, "$1 entries"],
    [/^Ảnh: (.+)$/, (_, x) => "Photo: " + nguon(x)],
    [/^Video: (.+)$/, (_, x) => "Video: " + nguon(x)],
    [/^Nguồn: (.+), YouTube$/, (_, x) => `Source: ${nguon(x)}, YouTube`],
    [/^Ảnh tư liệu (.+)$/, (_, x) => "Photo of " + tu(x)],
    [/^Video về (.+)$/, (_, x) => "Video about " + tu(x)],
    [/^, cách khoảng ([\d,]+) (k?m)\.$/, (_, s, d) => `, about ${so(s)} ${d} away.`],
    [/^Bạn đang ở ngoài vùng bản đồ, cách trung tâm Huế khoảng ([\d,]+) (k?m)\.$/, (_, s, d) => `You're outside the map area, about ${so(s)} ${d} from central Huế.`],
    // Bài tập
    [/^Đề (\d+)$/, "Quiz $1"],
    [/^Đề (\d+) – (.+) – Bài tập – Mình Kể Nớ Nghe$/, (_, n, x) => `Quiz ${n} – ${tu(x)} – Mình Kể Nớ Nghe`],
    [/^(\d+) câu trắc nghiệm$/, "$1 multiple-choice"],
    [/^(\d+) câu đúng sai$/, "$1 true/false"],
    [/^(\d+) câu$/, "$1 questions"],
    [/^(\d+) câu, mỗi câu (\d+) ý$/, "$1 questions, $2 statements each"],
    [/^Câu (\d+)\.$/, "Question $1."],
    [/^Trắc nghiệm (\d+\/\d+)$/, "Multiple choice: $1"],
    [/^Đúng sai (\d+\/\d+) ý$/, "True/False: $1 statements"],
    [/^ý đúng ở câu đúng sai (\d+)$/, "statements correct in True/False question $1"],
    [/^Xem lại booklet trang (\d+)$/, "Review page $1 of the booklet"],
    [/^Xem lại booklet trang (\d+) và (\d+)$/, "Review pages $1 and $2 of the booklet"],
    [/^Bạn còn (\d+) chỗ chưa làm\. Vẫn nộp bài\?$/, "You still have $1 unanswered items. Submit anyway?"]
  ];

  /* ---------- Tóm tắt 16 bài học (chỉ điều có trong booklet) ---------- */
  window.TOM_TAT = {
    "ls-01": "Nguyễn Tri Phương (1800–1873), from Đường Long village in Phong Điền, Huế, was a Nguyễn dynasty general who served under three emperors: Minh Mạng, Thiệu Trị and Tự Đức. He led the fight against the French on several fronts, organizing the defense of Đà Nẵng in 1858 and commanding Gia Định and the Chí Hòa fortress in 1860–1861. When the Hà Nội citadel fell on November 20, 1873, he was wounded and captured. He refused to have his wounds treated and fasted for nearly a month until he died, rather than cooperate with the enemy.",
    "ls-02": "Đặng Huy Trứ (1825–1874), from Thanh Lương village in Huế, was a reformer and one of Vietnam's notable poets and writers. On two missions to Hong Kong, in 1865 and 1867, he studied Western technology and sent books and newspapers home to support reform. In 1869 he opened Cảm Hiếu Đường, a photography studio, and he is regarded as the father of Vietnamese photography. He also ran the Bình Chuẩn trade office, was known for his integrity, and joined the resistance against the French in the north. He wrote more than 2,000 poems and prose works.",
    "ls-03": "In August 1945, as Japan surrendered to the Allies, the Thừa Thiên–Huế Uprising Committee called on the people to rise up. On the morning of August 23, tens of thousands of people from the surrounding districts marched into the city and took over key government offices without bloodshed. At 4 p.m., about 150,000 people rallied at Huế Stadium to proclaim a revolutionary government. One week later, on August 30, Emperor Bảo Đại abdicated at Ngọ Môn Gate, ending the monarchy that had ruled Vietnam for a thousand years.",
    "ls-04": "Huế was liberated during the General Offensive and Uprising of Spring 1975, soon after the victory in the Central Highlands. From March 5 to 25, the 2nd Army Corps and local forces split the enemy's lines and cut off their escape route to the sea. On the morning of March 26, Liberation forces entered the city and raised the revolutionary flag over the Flag Tower. The victory broke the enemy's strongest defenses in the north, left the city largely intact, and opened the way to Đà Nẵng (liberated on March 29) and the Hồ Chí Minh Campaign.",
    "vh-01": "According to legend, Emperor Minh Mạng was sailing his dragon boat along the Perfume River near Ngọc Trản Mountain when a precious jade cup slipped from his hand and sank. Everyone believed it was lost for good, until a giant turtle surfaced and returned the cup to the emperor. People began calling the temple on the mountain Hoàn Chén, meaning “returning the cup,” and over time local speech turned it into Hòn Chén. The folk name has lived on alongside its official Nguyễn-era names, Ngọc Trản Sơn Từ and Huệ Nam Điện.",
    "vh-02": "Sình village folk paintings first appeared around the 16th–17th centuries in Lại Ân village, where the Perfume and Bồ rivers meet. Artisans brush dó paper with powdered scallop shells from Tam Giang Lagoon to give it a shimmer, print black outlines from jackfruit-wood blocks, then paint them with brushes made from screw-pine roots, using colors from plants and minerals. Unlike decorative paintings elsewhere, these are used mainly in worship: families write their names and ages on figure paintings to ward off bad luck, then burn them after the ritual. Today the village also makes decorative paintings for visitors.",
    "vh-03": "Minh Mạng (1791–1841), the second emperor of the Nguyễn dynasty, is remembered not only as a ruler but also as a poet. His poetry carries the dignity of an emperor yet stays close to everyday life. He wrote to discipline himself, to reflect on harvests and state affairs, and to praise the beauty of Huế, and he had poems carved into palaces and tombs. His poem “Vị nông ngâm” (A Song for Farmers) expresses gratitude to the people who weave cloth and grow rice.",
    "vh-04": "Đạm Phương Nữ Sử (1881–1947), born Nguyễn Phúc Đồng Canh, was a granddaughter of Emperor Minh Mạng. Raised in privilege and fluent in both classical Chinese and French, she chose journalism and teaching to educate women. Her first article appeared in Nam Phong in 1918, followed by more than 200 pieces in papers such as Trung Bắc Tân Văn and Tiếng Dân. In 1926 she founded and led Nữ Công Học Hội (the Women's Labor-Study Association) in Huế, the first organization founded and led by Vietnamese women.",
    "dl-01": "The Perfume River rises in the Trường Sơn Mountains, where its two branches, the Tả Trạch and the Hữu Trạch, meet at Bằng Lãng. Instead of flowing straight to the sea like most rivers in central Vietnam, it winds below Ngọc Trản Mountain and Thiên Mụ Hill, slows almost to the stillness of a lake as it passes the Huế Citadel, and then empties into Tam Giang Lagoon. The river provides water, transport and livelihoods, supports dragon-boat tourism, hosts ca Huế singing and river festivals, and has long inspired poets.",
    "dl-02": "Trường Tiền Bridge spans the Perfume River in the heart of Huế, linking the Citadel and Đông Ba Market on the north bank with Lê Lợi Street on the south bank. It is 401.1 meters long and 6.2 meters wide, with six steel spans in the Gothic style. Its original name, given in 1899, was Thành Thái Bridge; locals called it Trường Tiền (often pronounced Tràng Tiền) after a royal mint that once stood near its northern end. In more than a century it has been renamed four times and has collapsed three times in storms and war.",
    "dl-03": "This covered wooden bridge in Thanh Thủy Chánh village was built in 1776 through the dedication of a woman named Trần Thị Đạo. Built in the “house above, bridge below” style, it is 18.75 meters long and 5.82 meters wide, and it serves both as a crossing and as a resting place for villagers and travelers. It has been restored five times, between 1847 and 2020, and has kept its artistic value. Every Tết, the wooden benches along its sides come alive with bài chòi folk singing games and a village market.",
    "dl-04": "Huế lies on the North Central Coast and is part of Vietnam's Central Key Economic Region, bordering the East Sea and Laos. Its territory brings together mountains, hills, coastal plains, the sea and islands, which supports a combined farming, forestry and fishing economy. A narrow, deep continental shelf makes deep-water ports such as Chân Mây possible, and Tam Giang is described as the largest lagoon in Southeast Asia. The climate blends north and south, but storms are frequent and Huế is the rainiest city in the country. The western forests are home to the rare saola and the giant muntjac.",
    "kt-01": "The booklet groups Huế's resources into four areas. Population and labor: about 1.19 million people, more than 68% living in urban areas, and a large workforce that is strong in education and healthcare but short of high-tech skills. Infrastructure: Chân Mây Port, Phú Bài Airport, the North–South Expressway, industrial parks and smart-city systems. Markets: a strong recovery in domestic spending and tourism, and growing exports of textiles, yarn, seafood and processed goods. Policy: status as a centrally governed city, with special mechanisms under Resolution 38 that favor a green, smart heritage city.",
    "kt-02": "Huế has more than 650,000 workers, and about 10,000 people enter the job market each year; in 2026 the city needs to provide jobs for 18,000 people. Employers increasingly look for digital skills, the ability to use AI, foreign languages and vocational training tailored to companies' needs. Work is shifting away from traditional farming toward modern manufacturing and high-tech industry, in places such as Phú Bài, Chân Mây–Lăng Cô and Kim Long Motor, and toward high-quality services such as heritage and eco-tourism, healthcare, logistics and the digital economy.",
    "kt-03": "In 2022, Huế's GRDP was about 66.3 trillion đồng, up 8.56%, or roughly 57 million đồng per person, which is fairly high for the region. Services made up 46.4% of the economy, industry and construction 34.6%, and agriculture, forestry and fisheries 10.6%. The economy is industrializing, though slowly. Industry and construction drive growth, led by beer, textiles, frit and power, while farming is moving toward commercial, organic and high-tech production, with products such as Thanh Trà pomelos and Nam Đông oranges.",
    "kt-04": "Huế plans to grow on the foundation of its heritage and culture: first as a centrally governed city, then as Vietnam's signature heritage city and a major Southeast Asian hub for culture, tourism and specialized healthcare, and eventually as a large, smart and creative “Festival city.” The target for 2026–2030 is growth of 9.5–10.5% a year, with services and industry taking a larger share as agriculture shrinks. A green industrial corridor links Phong Điền, Phú Bài and the Chân Mây–Lăng Cô Economic Zone."
  };

  batDauDich(TU_DIEN, MAU);
})();
