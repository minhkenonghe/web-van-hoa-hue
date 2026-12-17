/*
  Trình đọc booklet lật trang.
  - Máy tính: thư viện StPageFlip, 2 trang cạnh nhau.
  - Điện thoại, máy tính bảng: bộ lật trang tự viết js/lat-trang.js (1 trang, vuốt để lật,
    chụm 2 ngón hoặc chạm 2 lần để phóng to). Viết riêng vì StPageFlip trên điện thoại bị khựng.
  Gọi: MoSach("vhls")            → mở cuốn 1 từ bìa
       MoSach("dlkt", "kt-03")   → mở cuốn 2, nhảy tới bài kt-03
  Web đang ở tiếng Anh thì có thêm khung tóm tắt bài đang mở (window.TOM_TAT trong data/ngon-ngu/en.js).
*/
(function () {
  const BOOKS = window.BOOKS;
  const TI_LE = 1278 / 900;                                     // cao chia rộng của ảnh trang
  const KIEU_DIEN_THOAI = "(max-width: 760px), (pointer: coarse)";
  let fb, sach, pageFlip, lt, idSach, tongTrang = 0, henAnNen = 0, henDon = 0;

  const dungLatTrang = () => !!window.LatTrang && window.matchMedia(KIEU_DIEN_THOAI).matches;

  // Lật trang: dùng chung cho cả 2 kiểu trình đọc
  const sau = () => (lt ? lt.sau() : pageFlip && pageFlip.flipNext());
  const truoc = () => (lt ? lt.truoc() : pageFlip && pageFlip.flipPrev());
  const toi = (k) => (lt ? lt.toi(k) : pageFlip && pageFlip.flip(k));
  const trangDangXem = () => (lt ? lt.trang : pageFlip ? pageFlip.getCurrentPageIndex() : 0);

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
      ${window.TOM_TAT ? `<aside class="fb-tom-tat" id="fb-tom-tat">
        <button type="button" class="fb-tt-dau" aria-expanded="true" aria-controls="fb-tt-than"><span></span><i aria-hidden="true"></i></button>
        <div class="fb-tt-than" id="fb-tt-than"></div>
      </aside>` : ""}
      <div class="fb-anh-nho" id="fb-anh-nho"></div>
      <div class="fb-muc-luc" id="fb-muc-luc"></div>
      <div class="fb-duoi">
        <button class="fb-nut" id="fb-nut-muc-luc">☰ Mục lục</button>
        <button class="fb-nut fb-an-dt" id="fb-dau" aria-label="Về bìa">⏮</button>
        <button class="fb-nut" id="fb-truoc-2" aria-label="Trang trước">‹</button>
        <span class="fb-so-trang" id="fb-so-trang" aria-live="polite"></span>
        <button class="fb-nut" id="fb-sau-2" aria-label="Trang sau">›</button>
        <button class="fb-nut fb-an-dt" id="fb-cuoi" aria-label="Tới bìa sau">⏭</button>
        <button class="fb-nut" id="fb-nut-anh-nho" aria-label="Xem các trang">▦</button>
        <button class="fb-nut fb-an-dt" id="fb-phong-to" aria-label="Phóng to">⤢</button>
        <button class="fb-nut fb-an-dt" id="fb-toan-man-hinh" aria-label="Toàn màn hình">⛶</button>
      </div>`;
    document.body.appendChild(fb);

    const $ = (id) => document.getElementById(id);
    $("fb-dong").onclick = DongSach;
    $("fb-truoc").onclick = $("fb-truoc-2").onclick = truoc;
    $("fb-sau").onclick = $("fb-sau-2").onclick = sau;
    $("fb-dau").onclick = () => toi(0);
    $("fb-cuoi").onclick = () => toi(tongTrang - 1);
    $("fb-nut-muc-luc").onclick = (e) => { $("fb-muc-luc").classList.toggle("mo"); e.currentTarget.classList.toggle("bat"); };
    $("fb-nut-anh-nho").onclick = (e) => { $("fb-anh-nho").classList.toggle("mo"); e.currentTarget.classList.toggle("bat"); veLai(); };
    $("fb-phong-to").onclick = (e) => {
      if (lt) { lt.phongTo(); return; }   // điện thoại: phóng to trang đang xem
      $("fb-than").classList.toggle("phong-to"); e.currentTarget.classList.toggle("bat"); veLai();
    };
    $("fb-toan-man-hinh").onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (fb.requestFullscreen) fb.requestFullscreen();
    };

    // Khung tóm tắt: máy tính mở sẵn bên phải sách, điện thoại thu lại thành một thanh, chạm vào thì mở lên
    const tt = $("fb-tom-tat");
    if (tt) {
      const dat = (mo) => {
        tt.classList.toggle("mo", mo);
        fb.classList.toggle("co-tom-tat", mo);
        tt.firstElementChild.setAttribute("aria-expanded", String(mo));
        veLai();
      };
      tt.firstElementChild.onclick = () => dat(!tt.classList.contains("mo"));
      dat(!window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches);
    }

    document.addEventListener("keydown", (e) => {
      if (!fb.classList.contains("mo")) return;
      if (e.key === "ArrowRight") sau();
      if (e.key === "ArrowLeft") truoc();
      if (e.key === "Escape" && !document.fullscreenElement) {
        if (lt && lt.dangZoom) lt.phongTo(); else DongSach();
      }
    });

    // Kéo cửa sổ hẹp lại / rộng ra qua mốc điện thoại khi đang đọc: mở lại đúng trang bằng trình đọc hợp
    const mq = window.matchMedia(KIEU_DIEN_THOAI);
    const doiKieu = () => {
      if (!fb.classList.contains("mo") || !!lt === dungLatTrang()) return;
      MoSach(idSach, null, trangDangXem());
    };
    if (mq.addEventListener) mq.addEventListener("change", doiKieu);
  }

  /* Báo StPageFlip tính lại kích thước sau khi đổi khung */
  function veLai() { if (!lt) setTimeout(() => window.dispatchEvent(new Event("resize")), 60); }

  const soHai = (n) => String(n).padStart(2, "0");
  const anhLon = (n) => `assets/booklet/${idSach}/${soHai(n + 1)}.jpg`;     // n: số thứ tự trang, 0 là bìa
  const anhNho = (n) => `assets/booklet/${idSach}/nho/${soHai(n + 1)}.jpg`;
  const anhNet = (n) => `assets/booklet/${idSach}/net/${soHai(n + 1)}.jpg`; // ảnh nét hơn, dùng khi phóng to

  /* Tên của trang n, dùng cho chữ thay ảnh (alt) */
  function tenTrang(n) {
    if (n === 0) return `Bìa trước ${sach.cuon}: ${sach.ten}`;
    if (n === sach.soTrangAnh - 1) return `Bìa sau ${sach.cuon}`;
    const muc = [...sach.dau, ...sach.mang, ...sach.bai, ...sach.cuoi].find((m) => m.trang === n);
    return `${sach.cuon}, trang ${n}${muc ? ": " + muc.ten : ""}`;
  }

  /* ---------- Máy tính: sinh trang sách cho StPageFlip ---------- */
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
      // StPageFlip có thêm 1 trang trắng trước bìa sau, trang đó không có ảnh
      const trong = !lt && sach.soTrangAnh % 2 === 1 && i === tongTrang - 2;
      const so = lt || i < tongTrang - 1 ? i : sach.soTrangAnh - 1;
      const nen = trong ? "" : ` style="background-image:url(${anhNho(so)})"`;
      h += `<button data-den="${i}"${nen} aria-label="${trong ? "Mặt trong bìa sau" : tenTrang(so)}"></button>`;
    }
    hop.innerHTML = h;
  }

  function capNhatSoTrang(i) {
    const o = document.getElementById("fb-so-trang");
    const soNoiDung = sach.soTrangAnh - 2;            // số trang giữa 2 bìa
    const den = Math.min(i + 1, soNoiDung);
    const haiTrang = !lt && pageFlip && pageFlip.getOrientation() === "landscape";
    const hien = haiTrang && i > 0 && den > i ? `${i}–${den}` : `${Math.min(i, soNoiDung)}`;
    o.textContent = i === 0 ? "Bìa trước" : i >= tongTrang - 1 ? "Bìa sau" : `Trang ${hien} / ${soNoiDung}`;
    document.querySelectorAll("#fb-anh-nho button").forEach((b) => {
      b.classList.toggle("dang-xem", +b.dataset.den === i);
    });
    if (!lt) taiGan(i);
    veTomTat(haiTrang && i > 0 ? [i, i + 1] : [i]);
  }

  /* Tóm tắt các bài đang mở (chỉ có khi web ở ngôn ngữ khác tiếng Việt) */
  function veTomTat(cacTrang) {
    const tt = document.getElementById("fb-tom-tat");
    if (!tt) return;
    const bai = sach.bai.filter((b) => cacTrang.includes(b.trang) && window.TOM_TAT[b.ma]);
    tt.querySelector(".fb-tt-dau span").textContent = bai.length ? "Tóm tắt bài này" : "Tóm tắt bài học";
    const than = tt.querySelector(".fb-tt-than");
    than.innerHTML = bai.length
      ? bai.map((b) => `<h4>${b.ten}</h4><p>${window.TOM_TAT[b.ma]}</p>`).join("")
      : "<p>Mở tới trang bài học, tóm tắt của bài sẽ hiện ở đây.</p>";
    than.scrollTop = 0;
  }

  /* ---------- Mở / đóng ---------- */
  function dungTrinhDoc() {
    if (pageFlip) { pageFlip.destroy(); pageFlip = null; }
    if (lt) { lt.huy(); lt = null; }
  }

  // trangSo (không bắt buộc): mở thẳng tới trang này, dùng khi đổi kiểu trình đọc
  window.MoSach = function (id, maBai, trangSo) {
    if (!BOOKS[id]) return;
    if (!fb) taoKhung();
    idSach = id;
    sach = BOOKS[id];

    document.getElementById("fb-ten").textContent = `${sach.cuon}: ${sach.ten}`;

    clearTimeout(henDon);
    dungTrinhDoc();
    const san = document.getElementById("fb-san");
    san.innerHTML = "";

    let batDau = 0;
    if (maBai) {
      const b = sach.bai.find((x) => x.ma === maBai);
      if (b) batDau = b.trang;
    }
    if (trangSo != null) batDau = trangSo;

    const laDienThoai = dungLatTrang();
    fb.classList.toggle("lt-bat", laDienThoai);
    document.getElementById("fb-than").classList.remove("phong-to");
    const nutZoom = document.getElementById("fb-phong-to");
    nutZoom.classList.remove("bat");
    nutZoom.setAttribute("aria-label", "Phóng to");

    fb.classList.add("mo");
    document.body.style.overflow = "hidden";
    // Khung đọc hiện hẳn rồi thì ẩn trang web phía sau, và báo khung fanpage tạm dừng
    clearTimeout(henAnNen);
    henAnNen = setTimeout(() => {
      document.documentElement.classList.add("dang-doc-sach");
      window.dispatchEvent(new Event("mo-sach"));
    }, 400);

    /* Điện thoại, máy tính bảng */
    if (laDienThoai) {
      tongTrang = sach.soTrangAnh;
      lt = new window.LatTrang(san, {
        soTrang: tongTrang,
        tiLe: TI_LE,
        anh: anhLon,
        anhNet: anhNet,
        ten: tenTrang,
        batDau: Math.min(batDau, tongTrang - 1),
        khiDoi: capNhatSoTrang,
        khiZoom: (z) => {
          nutZoom.classList.toggle("bat", z);
          nutZoom.setAttribute("aria-label", z ? "Thu nhỏ" : "Phóng to");
        }
      });
      veMucLuc();
      veAnhNho();
      capNhatSoTrang(lt.trang);
      return;
    }

    /* Máy tính: StPageFlip */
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

    pageFlip = new St.PageFlip(sachEl, {
      width: 420, height: 595,          // tỉ lệ A5
      size: "stretch",
      minWidth: 300, maxWidth: 1000,
      minHeight: 425, maxHeight: 1420,
      showCover: true,                   // bìa đứng riêng, mở ra là trang 1 bên trái
      usePortrait: true,
      maxShadowOpacity: 0.5,
      mobileScrollSupport: false,
      flippingTime: 800
    });
    pageFlip.loadFromHTML(sachEl.querySelectorAll(".trang"));

    veMucLuc();
    veAnhNho();

    pageFlip.on("flip", (e) => capNhatSoTrang(e.data));
    pageFlip.on("changeOrientation", () => capNhatSoTrang(pageFlip.getCurrentPageIndex()));

    // Bìa sau: điện thoại đếm 17 trang, StPageFlip có thêm trang trắng nên bìa sau là trang 18
    if (trangSo != null && trangSo >= sach.soTrangAnh - 1) batDau = tongTrang - 1;
    capNhatSoTrang(0);
    if (batDau) { taiGan(batDau); setTimeout(() => pageFlip && pageFlip.flip(batDau), 650); }
  };

  window.DongSach = function () {
    if (!fb) return;
    if (document.fullscreenElement) document.exitFullscreen();
    clearTimeout(henAnNen);
    document.documentElement.classList.remove("dang-doc-sach");
    fb.classList.remove("mo");
    document.body.style.overflow = "";
    window.dispatchEvent(new Event("dong-sach"));
    // Điện thoại: đóng hẳn thì dọn trình đọc cho nhẹ máy (ảnh đã giải mã chiếm khá nhiều bộ nhớ)
    clearTimeout(henDon);
    if (lt) henDon = setTimeout(() => { if (!fb.classList.contains("mo") && lt) { lt.huy(); lt = null; } }, 500);
  };

  /* Bấm vào mục lục / ảnh nhỏ → nhảy trang */
  document.addEventListener("click", (e) => {
    const nut = e.target.closest("[data-den]");
    if (!nut || !fb || !fb.contains(nut) || (!pageFlip && !lt)) return;
    if (!lt) taiGan(+nut.dataset.den);
    toi(+nut.dataset.den);
    document.getElementById("fb-muc-luc").classList.remove("mo");
    document.getElementById("fb-nut-muc-luc").classList.remove("bat");
  });
})();
