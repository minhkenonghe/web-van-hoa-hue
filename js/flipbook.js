/*
  Trình đọc sách lật trang (dùng thư viện StPageFlip).
  Gọi: MoSach("vhls")            → mở cuốn 1 từ bìa
       MoSach("dlkt", "kt-03")   → mở cuốn 2, nhảy tới bài kt-03
*/
(function () {
  const BOOKS = window.BOOKS;
  let fb, sach, pageFlip, idSach, tongTrang = 0;

  /* ---------- Tạo khung trình đọc (chỉ 1 lần) ---------- */
  function taoKhung() {
    fb = document.createElement("div");
    fb.className = "fb";
    fb.setAttribute("role", "dialog");
    fb.setAttribute("aria-modal", "true");
    fb.innerHTML = `
      <div class="fb-tren">
        <div class="fb-ten"><span id="fb-ten"></span><small>Mình Kể Nớ Nghe</small></div>
        <button class="fb-nut fb-dong" id="fb-dong" aria-label="Đóng sách">✕ Đóng</button>
      </div>
      <div class="fb-than" id="fb-than">
        <button class="fb-mui trai" id="fb-truoc" aria-label="Trang trước">‹</button>
        <div class="fb-san" id="fb-san"></div>
        <button class="fb-mui phai" id="fb-sau" aria-label="Trang sau">›</button>
      </div>
      <div class="fb-anh-nho" id="fb-anh-nho"></div>
      <div class="fb-muc-luc" id="fb-muc-luc"></div>
      <div class="fb-duoi">
        <button class="fb-nut" id="fb-nut-muc-luc">☰ Mục lục</button>
        <button class="fb-nut fb-an-dt" id="fb-dau" aria-label="Về bìa">⏮</button>
        <button class="fb-nut" id="fb-truoc-2" aria-label="Trang trước">‹</button>
        <span class="fb-so-trang" id="fb-so-trang"></span>
        <button class="fb-nut" id="fb-sau-2" aria-label="Trang sau">›</button>
        <button class="fb-nut fb-an-dt" id="fb-cuoi" aria-label="Tới bìa sau">⏭</button>
        <button class="fb-nut" id="fb-nut-anh-nho" aria-label="Xem các trang">▦</button>
        <button class="fb-nut fb-an-dt" id="fb-phong-to" aria-label="Phóng to">⤢</button>
        <button class="fb-nut fb-an-dt" id="fb-toan-man-hinh" aria-label="Toàn màn hình">⛶</button>
      </div>`;
    document.body.appendChild(fb);

    const $ = (id) => document.getElementById(id);
    $("fb-dong").onclick = DongSach;
    $("fb-truoc").onclick = $("fb-truoc-2").onclick = () => pageFlip.flipPrev();
    $("fb-sau").onclick = $("fb-sau-2").onclick = () => pageFlip.flipNext();
    $("fb-dau").onclick = () => pageFlip.flip(0);
    $("fb-cuoi").onclick = () => pageFlip.flip(tongTrang - 1);
    $("fb-nut-muc-luc").onclick = (e) => { $("fb-muc-luc").classList.toggle("mo"); e.currentTarget.classList.toggle("bat"); };
    $("fb-nut-anh-nho").onclick = (e) => { $("fb-anh-nho").classList.toggle("mo"); e.currentTarget.classList.toggle("bat"); veLai(); };
    $("fb-phong-to").onclick = (e) => { $("fb-than").classList.toggle("phong-to"); e.currentTarget.classList.toggle("bat"); veLai(); };
    $("fb-toan-man-hinh").onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (fb.requestFullscreen) fb.requestFullscreen();
    };

    document.addEventListener("keydown", (e) => {
      if (!fb.classList.contains("mo")) return;
      if (e.key === "ArrowRight") pageFlip.flipNext();
      if (e.key === "ArrowLeft") pageFlip.flipPrev();
      if (e.key === "Escape" && !document.fullscreenElement) DongSach();
    });
  }


  /* Báo thư viện tính lại kích thước sau khi đổi khung */
  function veLai() { setTimeout(() => window.dispatchEvent(new Event("resize")), 60); }

  const soHai = (n) => String(n).padStart(2, "0");
  const anhLon = (n) => `assets/booklet/${idSach}/${soHai(n + 1)}.jpg`;     // n: số thứ tự trang, 0 là bìa
  const anhNho = (n) => `assets/booklet/${idSach}/nho/${soHai(n + 1)}.jpg`;

  /* Tên của trang n, dùng cho chữ thay ảnh (alt) */
  function tenTrang(n) {
    if (n === 0) return `Bìa trước ${sach.cuon}: ${sach.ten}`;
    if (n === sach.soTrangAnh - 1) return `Bìa sau ${sach.cuon}`;
    const muc = [...sach.dau, ...sach.mang, ...sach.bai, ...sach.cuoi].find((m) => m.trang === n);
    return `${sach.cuon}, trang ${n}${muc ? ": " + muc.ten : ""}`;
  }

  /* ---------- Sinh trang sách từ ảnh ---------- */
  // Bìa trước đứng riêng, mở bìa ra là trang 1 (lời nói đầu) bên trái, trang 2 (mục lục) bên phải.
  // Bìa sau cũng phải đứng riêng, nên khi số trang lẻ thì chèn 1 trang trắng (mặt trong bìa sau).
  function taoTrang() {
    const n = sach.soTrangAnh;
    const ds = [];
    for (let i = 0; i < n; i++) {
      const cung = i === 0 || i === n - 1 ? ' data-density="hard"' : "";
      if (i === n - 1 && n % 2 === 1) ds.push(`<div class="trang trang-anh trang-trong" aria-hidden="true"></div>`);
      ds.push(`<div class="trang trang-anh"${cung}><img src="${anhLon(i)}" alt="${tenTrang(i)}" loading="lazy" decoding="async"></div>`);
    }
    return ds;
  }

  /* Tải trước ảnh các trang gần trang đang xem để lật không bị trắng */
  let dsTrang = [];
  function taiGan(i) {
    dsTrang.forEach((el, k) => {
      const img = el.querySelector("img");
      if (img && k >= i - 2 && k <= i + 4) img.loading = "eager";
    });
  }

  /* ---------- Mục lục & ảnh nhỏ ---------- */
  function veMucLuc() {
    const nut = (m) => `<button data-den="${m.trang}">${m.ten}<span>${m.trang}</span></button>`;
    let h = `<h4>${sach.ten}</h4><button data-den="0">Bìa <span>–</span></button>`;
    h += sach.dau.map(nut).join("");
    sach.mang.forEach((m) => {
      h += `<button class="nhom" data-den="${m.trang}">${m.ten}</button>`;
      h += sach.bai.filter((b) => b.ma.startsWith(m.ma)).map(nut).join("");
    });
    h += `<div class="nhom">Cuối sách</div>` + sach.cuoi.map(nut).join("");
    const ml = document.getElementById("fb-muc-luc");
    ml.innerHTML = h;
    ml.classList.remove("mo");
    document.getElementById("fb-nut-muc-luc").classList.remove("bat");
  }

  function veAnhNho() {
    const hop = document.getElementById("fb-anh-nho");
    let h = "";
    for (let i = 0; i < tongTrang; i++) {
      // Trang trắng chèn thêm không có ảnh
      const trong = sach.soTrangAnh % 2 === 1 && i === tongTrang - 2;
      const so = i < tongTrang - 1 ? i : sach.soTrangAnh - 1;
      const nen = trong ? "" : ` style="background-image:url(${anhNho(so)})"`;
      h += `<button data-den="${i}"${nen} aria-label="${trong ? "Mặt trong bìa sau" : tenTrang(so)}"></button>`;
    }
    hop.innerHTML = h;
  }

  function capNhatSoTrang(i) {
    const o = document.getElementById("fb-so-trang");
    const soNoiDung = sach.soTrangAnh - 2;            // số trang giữa 2 bìa
    const den = Math.min(i + 1, soNoiDung);
    const hien = pageFlip.getOrientation() === "landscape" && i > 0 && den > i ? `${i}–${den}` : `${Math.min(i, soNoiDung)}`;
    o.textContent = i === 0 ? "Bìa trước" : i >= tongTrang - 1 ? "Bìa sau" : `Trang ${hien} / ${soNoiDung}`;
    document.querySelectorAll("#fb-anh-nho button").forEach((b) => {
      b.classList.toggle("dang-xem", +b.dataset.den === i);
    });
    taiGan(i);
  }

  /* ---------- Mở / đóng ---------- */
  window.MoSach = function (id, maBai) {
    if (!BOOKS[id]) return;
    if (!fb) taoKhung();
    idSach = id;
    sach = BOOKS[id];

    document.getElementById("fb-ten").textContent = `${sach.cuon}: ${sach.ten}`;

    if (pageFlip) { pageFlip.destroy(); pageFlip = null; }
    const san = document.getElementById("fb-san");
    san.innerHTML = "";
    const sachEl = document.createElement("div");
    const trang = taoTrang();
    sachEl.innerHTML = trang.join("");
    san.appendChild(sachEl);
    tongTrang = trang.length;
    dsTrang = [...sachEl.querySelectorAll(".trang")];

    // Bóng gáy: trang lẻ nằm bên trái, trang chẵn bên phải
    dsTrang.forEach((el, i) => {
      if (i > 0 && i < tongTrang - 1) el.classList.add(i % 2 ? "trai" : "phai");
    });

    fb.classList.add("mo");
    document.body.style.overflow = "hidden";

    pageFlip = new St.PageFlip(sachEl, {
      width: 420, height: 595,          // tỉ lệ A5
      size: "stretch",
      minWidth: 300, maxWidth: 1000,
      minHeight: 425, maxHeight: 1420,
      showCover: true,                   // bìa đứng riêng, mở ra là trang 1 bên trái
      usePortrait: true,                 // điện thoại: 1 trang
      maxShadowOpacity: 0.5,
      mobileScrollSupport: false,
      flippingTime: 800
    });
    pageFlip.loadFromHTML(sachEl.querySelectorAll(".trang"));

    veMucLuc();
    veAnhNho();

    pageFlip.on("flip", (e) => capNhatSoTrang(e.data));
    pageFlip.on("changeOrientation", () => capNhatSoTrang(pageFlip.getCurrentPageIndex()));

    let batDau = 0;
    if (maBai) {
      const b = sach.bai.find((x) => x.ma === maBai);
      if (b) batDau = b.trang;
    }
    capNhatSoTrang(0);
    if (batDau) { taiGan(batDau); setTimeout(() => pageFlip.flip(batDau), 650); }
  };

  window.DongSach = function () {
    if (!fb) return;
    if (document.fullscreenElement) document.exitFullscreen();
    fb.classList.remove("mo");
    document.body.style.overflow = "";
  };

  /* Bấm vào mục lục / ảnh nhỏ → nhảy trang */
  document.addEventListener("click", (e) => {
    const nut = e.target.closest("[data-den]");
    if (!nut || !pageFlip || !fb.contains(nut)) return;
    taiGan(+nut.dataset.den);
    pageFlip.flip(+nut.dataset.den);
    document.getElementById("fb-muc-luc").classList.remove("mo");
    document.getElementById("fb-nut-muc-luc").classList.remove("bat");
  });
})();
