/*
  Bộ lật trang cho điện thoại và máy tính bảng (tự viết, không dùng thư viện).

  Làm theo cách của Heyzine (thư viện turn.js): chỗ gấp của trang được tạo bằng vài lớp
  xoay quanh đường gấp. Mỗi khung hình chỉ đổi "transform" của các lớp, không vẽ lại ảnh,
  nên lật mượt cả trên điện thoại yếu. Máy tính vẫn dùng StPageFlip (2 trang) như cũ.

  Cách dùng (js/flipbook.js gọi):
    const lt = new LatTrang(hop, {
      soTrang: 17,                 // tổng số trang, trang 0 là bìa trước
      tiLe: 1278 / 900,            // cao chia rộng của trang
      anh: (i) => "...jpg",        // ảnh trang i
      anhNet: (i) => "...jpg",     // ảnh nét hơn, chỉ tải khi phóng to (có thể bỏ)
      ten: (i) => "...",           // chữ thay ảnh (alt)
      batDau: 0,                   // mở ở trang nào
      khiDoi: (i) => {},           // gọi mỗi khi sang trang mới
      khiZoom: (dangZoom) => {}    // gọi khi phóng to hoặc thu về
    });
    lt.sau(); lt.truoc(); lt.toi(5); lt.phongTo(); lt.trang; lt.huy();

  Thao tác trên trang:
    - Vuốt ngang: trang cong lên theo ngón tay, thả ra thì lật tiếp hoặc trả về.
    - Chạm mép trái / phải màn hình: lật trang trước / sau.
    - Chụm 2 ngón hoặc chạm 2 lần vào giữa trang: phóng to. Đang phóng to thì kéo 1 ngón để xem các chỗ.
*/
(function () {
  "use strict";

  // ----- Chỉnh độ nhạy ở đây -----
  const HE_SO_KEO = 1.35;      // ngón tay đi 1px thì góc trang đi bao nhiêu px
  const NGUONG = 0.28;         // kéo được 28% bề rộng trang rồi thả là lật luôn
  const TOC_DO = 0.32;         // hoặc vuốt nhanh hơn 0,32 px mỗi mili giây
  const THOI_GIAN_LAT = 620;   // mili giây, khi lật bằng nút hoặc chạm mép
  const NANG_GOC = 0.12;       // góc trang hơi nhấc lên khi lật (tính theo chiều cao trang)
  const ZOOM_TOI_DA = 4;
  const ZOOM_CHAM_DOI = 2.5;   // chạm 2 lần vào giữa trang thì phóng to bấy nhiêu lần
  const ZOOM_NUT = 2.2;        // bấm nút phóng to

  const kep = (v, a, b) => Math.min(b, Math.max(a, v));
  const deuRa = (t) => 1 - Math.pow(1 - t, 3);                                       // nhanh rồi chậm dần
  const deuHaiDau = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // chậm, nhanh, chậm
  const giamChuyenDong = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function taoDiv(lop, cha) {
    const d = document.createElement("div");
    d.className = lop;
    if (cha) cha.appendChild(d);
    return d;
  }

  window.LatTrang = function (hop, tc) {
    const n = tc.soTrang;
    const tiLe = tc.tiLe || 1.414;
    let i = kep(tc.batDau || 0, 0, n - 1);   // trang đang xem

    /* ---------- Dựng các lớp ----------
       .lt            khung nhận thao tác, phủ kín chỗ đọc
       └ .lt-zoom     lớp phóng to / kéo
         └ .lt-san    trang sách (rộng W, cao H)
           ├ .lt-duoi   trang nằm dưới, lộ ra khi trang trên cong lên
           ├ .lt-tren   trang đang lật: chỉ phần phía gáy của đường gấp còn nằm phẳng
           │ └ .lt-mat-na (che nửa mặt phẳng)  └ .lt-ruot (xoay ngược lại cho ảnh đứng thẳng)  └ ảnh
           └ .lt-lop    phần trang bị gấp lên (mặt sau tờ giấy)
             └ .lt-mat-na └ .lt-ruot └ .lt-mat-sau (lật đối xứng qua đường gấp)
    */
    const khung = taoDiv("lt", hop);
    khung.setAttribute("role", "region");
    khung.setAttribute("aria-label", "Trang sách. Vuốt ngang để lật trang, chụm 2 ngón để phóng to.");
    const lopZoom = taoDiv("lt-zoom", khung);
    const san = taoDiv("lt-san", lopZoom);
    const duoi = taoDiv("lt-trang lt-duoi", san);
    const bongDuoi = taoDiv("lt-bong lt-bong-duoi", duoi);
    const tren = taoDiv("lt-trang lt-tren", san);
    const mat1 = taoDiv("lt-mat-na", tren);
    const ruot1 = taoDiv("lt-ruot", mat1);
    const lop = taoDiv("lt-lop", san);
    const mat2 = taoDiv("lt-mat-na", lop);
    const ruot2 = taoDiv("lt-ruot", mat2);
    const matSau = taoDiv("lt-mat-sau", ruot2);
    const bongLat = taoDiv("lt-bong lt-bong-lat", matSau);

    let W = 300, H = 425, D = 520, L = 1200, ox = 0, oy = 0, Rw = 0, Rh = 0;

    /* ---------- Kho ảnh: mỗi trang 1 thẻ <img>, tải trước và giải mã sẵn ---------- */
    const kho = new Map();
    function layAnh(k) {
      let img = kho.get(k);
      if (!img) {
        img = new Image();
        img.className = "lt-anh";
        img.alt = tc.ten ? tc.ten(k) : "";
        img.draggable = false;
        img.decoding = "async";
        img.src = tc.anh(k);
        if (img.decode) img.decode().catch(() => {});
        kho.set(k, img);
      }
      return img;
    }
    // Đặt ảnh trang k vào một lớp (k < 0: để trống). Thẻ <img> được chuyển chỗ, không tải lại.
    function datAnh(chua, k) {
      const img = k >= 0 && k < n ? layAnh(k) : null;
      chua.querySelectorAll(":scope > img.lt-anh").forEach((el) => { if (el !== img) el.remove(); });
      if (img && img.parentNode !== chua) chua.insertBefore(img, chua.firstChild);
    }
    function taiTruoc(k) {
      for (let j = k - 2; j <= k + 3; j++) if (j >= 0 && j < n) layAnh(j);
      kho.forEach((img, j) => { if (Math.abs(j - k) > 6 && !img.parentNode) kho.delete(j); });
    }

    /* ---------- Bố trí theo kích thước màn hình ---------- */
    let canBoTri = false;
    function boTri() {
      if (dangLat || hh) { canBoTri = true; return; }
      canBoTri = false;
      Rw = khung.clientWidth; Rh = khung.clientHeight;
      if (!Rw || !Rh) return;
      const le = Rw < 520 ? 10 : 22;
      W = Math.max(120, Math.floor(Math.min(Rw - le * 2, (Rh - le * 2) / tiLe)));
      H = Math.round(W * tiLe);
      ox = Math.round((Rw - W) / 2);
      oy = Math.round((Rh - H) / 2);
      D = Math.hypot(W, H);
      L = Math.ceil(D * 2.2);
      khung.style.setProperty("--w", W + "px");
      khung.style.setProperty("--h", H + "px");
      khung.style.setProperty("--L", L + "px");
      san.style.left = ox + "px";
      san.style.top = oy + "px";
      san.style.width = W + "px";
      san.style.height = H + "px";
      if (s !== 1) zoomVeNgay();
      veYen();
    }

    /* ---------- Vẽ trang đang gấp ----------
       Tọa độ tính trong trang: gốc ở góc trên bên trái, gáy sách là cạnh trái (x = 0).
       gocLat là góc trang đang được kéo (góc dưới hoặc góc trên bên phải), P là chỗ góc đó đang tới.
       Đường gấp là đường trung trực của đoạn từ gocLat tới P. */
    let gocLat = { x: 0, y: 0 };

    // Giữ cho tờ giấy không bị "kéo giãn": góc trang không đi xa hơn bề rộng trang tính từ gáy
    function rangBuoc(P) {
      const C = gocLat;
      P.x = kep(P.x, -W, W);
      P.y = C.y > 0 ? Math.min(P.y, H) : Math.max(P.y, 0);
      const y1 = C.y, y2 = H - C.y;              // điểm gáy cùng phía và khác phía với góc đang kéo
      let dx = P.x, dy = P.y - y1, d = Math.hypot(dx, dy);
      if (d > W) { P.x = dx * W / d; P.y = y1 + dy * W / d; }
      dx = P.x; dy = P.y - y2; d = Math.hypot(dx, dy);
      if (d > D) { P.x = dx * D / d; P.y = y2 + dy * D / d; }
      return P;
    }

    // Điểm P khi góc trang ở hoành độ px (góc hơi nhấc lên ở giữa đường đi)
    function diem(px, yLech) {
      px = kep(px, -W, W);
      const p = (W - px) / (2 * W);
      const huongNang = gocLat.y > 0 ? -1 : 1;
      return rangBuoc({ x: px, y: gocLat.y + yLech + huongNang * NANG_GOC * H * Math.sin(Math.PI * p) });
    }

    function ve(P) {
      const C = gocLat;
      const mx = (C.x + P.x) / 2, my = (C.y + P.y) / 2;
      let nx = C.x - P.x, ny = C.y - P.y;
      const dai = Math.hypot(nx, ny);
      if (dai < 0.5) {                     // chưa gấp chút nào
        mat1.style.transform = ruot1.style.transform = "none";
        lop.style.visibility = "hidden";
        bongDuoi.style.opacity = "0";
        return;
      }
      lop.style.visibility = "visible";
      nx /= dai; ny /= dai;                 // hướng từ đường gấp về phía góc đang kéo
      const a = Math.atan2(ny, nx);
      // Mặt nạ: cạnh phải nằm trên đường gấp, che phần phía góc kéo
      const tMat = `translate(${mx}px,${my}px) rotate(${a}rad) translate(${-L}px,${-L / 2}px)`;
      // Ruột: xoay ngược lại để ảnh trang vẫn đứng thẳng như cũ
      const tRuot = `translate(${L}px,${L / 2}px) rotate(${-a}rad) translate(${-mx}px,${-my}px)`;
      mat1.style.transform = tMat;
      ruot1.style.transform = tRuot;
      mat2.style.transform = `translate(${mx}px,${my}px) rotate(${a}rad) translate(${1 - L}px,${-L / 2}px)`;
      ruot2.style.transform = `translate(${L - 1}px,${L / 2}px) rotate(${-a}rad) translate(${-mx}px,${-my}px)`;
      // Mặt sau tờ giấy: lấy đối xứng qua đường gấp
      const k = 2 * (mx * nx + my * ny);
      matSau.style.transform = `matrix(${1 - 2 * nx * nx},${-2 * nx * ny},${-2 * nx * ny},${1 - 2 * ny * ny},${k * nx},${k * ny})`;
      // Bóng đổ dọc theo đường gấp: đậm nhất khi lật được nửa đường
      const p = kep((W - P.x) / (2 * W), 0, 1), s1 = Math.sin(Math.PI * p);
      const tDai = `translate(${mx}px,${my}px) rotate(${a}rad) translate(0,${-L / 2}px)`;
      bongDuoi.style.transform = `${tDai} scaleX(${(0.12 + 0.6 * s1).toFixed(3)})`;
      bongDuoi.style.opacity = (Math.min(1, p * 10) * Math.sqrt(1 - p)).toFixed(3);
      // Gần lật hết thì phần gấp đã nằm ngoài trang (bên trái): cho mờ dần, khỏi hiện tờ giấy trắng ở lề
      lop.style.opacity = p > 0.72 ? ((1 - p) / 0.28).toFixed(3) : "1";
      bongLat.style.transform = `${tDai} scaleX(${(0.18 + 0.7 * s1).toFixed(3)})`;
      bongLat.style.opacity = (0.4 + 0.6 * s1).toFixed(3);
    }

    // Trang nằm yên: trang i phẳng, trang i+1 nằm sẵn bên dưới để lật tới là có ngay
    function veYen() {
      mat1.style.transform = ruot1.style.transform = "none";
      lop.style.visibility = "hidden";
      bongDuoi.style.opacity = "0";
      khung.classList.remove("dang-lat");
      san.classList.toggle("con-sau", i < n - 1);
    }

    /* ---------- Lật trang ---------- */
    let dangLat = null;   // { huong: 1 tới / -1 lui, dich: trang sẽ tới, p: đã lật bao nhiêu (0..1), yLech }
    let hh = 0, hhXong = null;

    function batDauLat(huong, gocY, dich) {
      if (dangLat) return false;
      const den = dich == null ? i + huong : dich;
      if (den < 0 || den >= n || den === i) return false;
      gocLat = { x: W, y: gocY };
      if (huong > 0) { datAnh(ruot1, i); datAnh(duoi, den); }     // trang i cong lên, lộ trang mới bên dưới
      else { datAnh(duoi, i); datAnh(ruot1, den); }               // trang cũ quay về, đè lên trang i
      xoaNet();
      dangLat = { huong, dich: den, p: huong > 0 ? 0 : 1, yLech: 0 };
      khung.classList.add("dang-lat");
      ve(diem(W - 2 * W * dangLat.p, 0));
      return true;
    }

    function ketThucLat(ok) {
      if (!dangLat) return;
      if (ok) i = dangLat.dich;
      dangLat = null;
      datAnh(ruot1, i);
      datAnh(duoi, i + 1 < n ? i + 1 : -1);
      veYen();
      if (ok) {
        taiTruoc(i);
        if (tc.khiDoi) tc.khiDoi(i);
      }
      if (canBoTri) boTri();
    }

    // Chạy hiệu ứng từ p0 tới p1 (p: 0 = trang phẳng, 1 = đã lật hết sang trái)
    function chay(p0, p1, yLech0, ms, ham, xong) {
      dungChay(false);
      const t0 = performance.now();
      hhXong = xong;
      const buoc = (bay) => {
        const t = ms > 0 ? Math.min(1, (bay - t0) / ms) : 1;
        const e = ham(t);
        const p = p0 + (p1 - p0) * e;
        if (dangLat) dangLat.p = p;
        ve(diem(W - 2 * W * p, yLech0 * (1 - e)));
        if (t < 1) hh = requestAnimationFrame(buoc);
        else { hh = 0; const x = hhXong; hhXong = null; if (x) x(); }
      };
      hh = requestAnimationFrame(buoc);
    }
    // Dừng hiệu ứng đang chạy; xongLuon = true thì nhảy tới kết quả cuối ngay
    function dungChay(xongLuon) {
      if (hh) cancelAnimationFrame(hh);
      hh = 0;
      const x = hhXong;
      hhXong = null;
      if (xongLuon && x) x();
    }

    const thoiGian = () => (giamChuyenDong() ? 160 : THOI_GIAN_LAT);

    function sau() {
      dungChay(true);
      if (s > 1.01) zoomVeNgay();
      if (batDauLat(1, H)) chay(0, 1, 0, thoiGian(), deuHaiDau, () => ketThucLat(true));
    }
    function truoc() {
      dungChay(true);
      if (s > 1.01) zoomVeNgay();
      if (batDauLat(-1, H)) chay(1, 0, 0, thoiGian(), deuHaiDau, () => ketThucLat(true));
    }
    // Nhảy tới trang bất kỳ (mục lục, ảnh nhỏ): vẫn lật 1 lần cho tự nhiên
    function toi(k) {
      k = kep(Math.round(k), 0, n - 1);
      dungChay(true);
      if (k === i) return;
      if (s > 1.01) zoomVeNgay();
      const img = layAnh(k);
      const choAnh = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      Promise.race([choAnh, new Promise((r) => setTimeout(r, 400))]).then(() => {
        if (dangLat || hh || k === i) return;
        const huong = k > i ? 1 : -1;
        if (batDauLat(huong, H, k)) chay(huong > 0 ? 0 : 1, huong > 0 ? 1 : 0, 0, thoiGian(), deuHaiDau, () => ketThucLat(true));
      });
    }

    // Thả tay sau khi kéo: lật tiếp hay trả về tùy quãng đã kéo và tốc độ vuốt
    function thaLat(v) {
      const l = dangLat;
      if (!l) return;
      const keo = l.huong > 0 ? l.p * 2 : (1 - l.p) * 2;   // quãng góc trang đã đi, tính theo bề rộng trang
      const ok = l.huong > 0
        ? v < -TOC_DO || (keo > NGUONG && v < 0.15)
        : v > TOC_DO || (keo > NGUONG && v > -0.15);
      const dich = (l.huong > 0) === ok ? 1 : 0;
      const ms = giamChuyenDong() ? 120 : 140 + 320 * Math.abs(dich - l.p);
      chay(l.p, dich, l.yLech, ms, deuRa, () => ketThucLat(ok));
    }

    /* ---------- Phóng to ---------- */
    let s = 1, tx = 0, ty = 0, hhZoom = 0, net = null;

    function apZoom() {
      lopZoom.style.transform = s === 1 && tx === 0 && ty === 0 ? "" : `translate3d(${tx}px,${ty}px,0) scale(${s})`;
    }
    // Không cho kéo trang ra khỏi màn hình; trang nhỏ hơn màn hình thì để giữa
    function gioiHan(s2, x, y) {
      if (s2 <= 1.001) return { x: 0, y: 0 };
      const w = W * s2, h = H * s2;
      return {
        x: w <= Rw ? (Rw - w) / 2 - ox * s2 : kep(x, Rw - (ox + W) * s2, -ox * s2),
        y: h <= Rh ? (Rh - h) / 2 - oy * s2 : kep(y, Rh - (oy + H) * s2, -oy * s2)
      };
    }
    let zoomDich = null;
    function chayZoom(s1, x1, y1, ms) {
      cancelAnimationFrame(hhZoom);
      zoomDich = { s: s1, x: x1, y: y1 };
      const s0 = s, x0 = tx, y0 = ty, t0 = performance.now();
      khung.classList.add("dang-zoom");
      const buoc = (bay) => {
        const t = ms > 0 ? Math.min(1, (bay - t0) / ms) : 1, e = deuRa(t);
        s = s0 + (s1 - s0) * e; tx = x0 + (x1 - x0) * e; ty = y0 + (y1 - y0) * e;
        if (t >= 1) { s = s1; tx = x1; ty = y1; }
        apZoom();
        if (t < 1) hhZoom = requestAnimationFrame(buoc);
        else { hhZoom = 0; xongZoom(); }
      };
      hhZoom = requestAnimationFrame(buoc);
    }
    // Phóng to sao cho điểm (cx, cy) trên màn hình đứng yên
    function zoomQuanh(s2, cx, cy, ms) {
      s2 = kep(s2, 1, ZOOM_TOI_DA);
      const g = gioiHan(s2, cx - ((cx - tx) / s) * s2, cy - ((cy - ty) / s) * s2);
      chayZoom(s2, g.x, g.y, ms);
    }
    function xongZoom() {
      if (s < 1.01) { s = 1; tx = 0; ty = 0; apZoom(); }
      khung.classList.remove("dang-zoom");   // bỏ will-change để trình duyệt vẽ lại chữ cho nét
      const z = s > 1.01;
      khung.classList.toggle("da-zoom", z);
      if (z) taiNet();
      if (tc.khiZoom) tc.khiZoom(z);
    }
    function zoomVeNgay() {
      cancelAnimationFrame(hhZoom);
      hhZoom = 0;
      s = 1; tx = 0; ty = 0;
      apZoom();
      xongZoom();
    }
    function zoomXongNgay() {   // đang chạy hiệu ứng phóng to mà chạm vào: nhảy tới kết quả luôn
      if (!hhZoom || !zoomDich) return;
      cancelAnimationFrame(hhZoom);
      hhZoom = 0;
      s = zoomDich.s; tx = zoomDich.x; ty = zoomDich.y;
      apZoom();
      xongZoom();
    }
    function chotZoom() {   // buông tay sau khi chụm / kéo
      if (s < 1.05) { chayZoom(1, 0, 0, 220); return; }
      const s2 = Math.min(s, ZOOM_TOI_DA), g = gioiHan(s2, tx, ty);
      chayZoom(s2, g.x, g.y, 200);
    }
    function phongTo() {
      dungChay(true);
      if (s > 1.01) chayZoom(1, 0, 0, 260);
      else zoomQuanh(ZOOM_NUT, Rw / 2, oy + H * 0.4, 280);
    }
    // Ảnh nét hơn cho trang đang phóng to (tải 1 lần, hiện đè lên ảnh thường)
    function taiNet() {
      if (!tc.anhNet || (net && +net.dataset.trang === i)) return;
      xoaNet();
      const anh = new Image();
      anh.className = "lt-net";
      anh.alt = "";
      anh.draggable = false;
      anh.decoding = "async";
      anh.dataset.trang = i;
      anh.onload = () => anh.classList.add("hien");
      anh.src = tc.anhNet(i);
      tren.appendChild(anh);
      net = anh;
    }
    function xoaNet() { if (net) { net.remove(); net = null; } }

    /* ---------- Thao tác chạm / chuột ---------- */
    const cham = new Map();   // các ngón tay đang chạm: id → {x, y}
    let cu = null;            // thao tác đang làm: cho (chưa rõ) | lat | keo | chum | bo
    let chamTruoc = null;     // lần chạm trước, để nhận ra chạm 2 lần
    let hcn = null;

    const toaDo = (e) => ({ x: e.clientX - hcn.left, y: e.clientY - hcn.top });
    const khoangCach = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const giua2 = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

    function batDauChum() {
      const [a, b] = [...cham.values()];
      cancelAnimationFrame(hhZoom);
      hhZoom = 0;
      cu = { kieu: "chum", d0: Math.max(10, khoangCach(a, b)), m0: giua2(a, b), s0: s, x0: tx, y0: ty };
      khung.classList.add("dang-zoom");
    }

    function xuongTay(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      hcn = khung.getBoundingClientRect();
      try { khung.setPointerCapture(e.pointerId); } catch (_) { /* bỏ qua */ }
      cham.set(e.pointerId, toaDo(e));
      if (cham.size === 1) {
        dungChay(true);
        zoomXongNgay();
        const p = toaDo(e);
        cu = { kieu: "cho", x0: p.x, y0: p.y, sx: tx, sy: ty, ds: [] };
      } else if (cham.size === 2) {
        if (cu && cu.kieu === "lat") ketThucLat(false);   // đang lật mà đặt thêm ngón: chuyển sang phóng to
        batDauChum();
      }
    }

    function diTay(e) {
      if (!cham.has(e.pointerId) || !cu) return;
      const p = toaDo(e);
      cham.set(e.pointerId, p);

      if (cu.kieu === "chum") {
        if (cham.size < 2) return;
        const [a, b] = [...cham.values()];
        const s2 = kep(cu.s0 * khoangCach(a, b) / cu.d0, 0.85, ZOOM_TOI_DA);
        const m = giua2(a, b);
        const cx = (cu.m0.x - cu.x0) / cu.s0, cy = (cu.m0.y - cu.y0) / cu.s0;   // điểm trên trang nằm giữa 2 ngón
        s = s2; tx = m.x - cx * s2; ty = m.y - cy * s2;
        apZoom();
        return;
      }
      if (cham.size !== 1) return;
      const dx = p.x - cu.x0, dy = p.y - cu.y0;

      if (cu.kieu === "cho") {
        if (Math.hypot(dx, dy) < 8) return;
        if (s > 1.01) { cu.kieu = "keo"; khung.classList.add("dang-zoom"); }
        else if (Math.abs(dx) > Math.abs(dy) * 0.8) {
          const huong = dx < 0 ? 1 : -1;
          cu.kieu = batDauLat(huong, cu.y0 - oy < H / 2 ? 0 : H) ? "lat" : "bo";
        } else cu.kieu = "bo";   // vuốt dọc: bỏ qua
      }

      if (cu.kieu === "lat" && dangLat) {
        cu.ds.push({ x: p.x, t: e.timeStamp });
        if (cu.ds.length > 8) cu.ds.shift();
        const px = (dangLat.huong > 0 ? W : -W) + dx * HE_SO_KEO;
        dangLat.yLech = dy * 0.5;
        const P = diem(px, dangLat.yLech);
        dangLat.p = kep((W - P.x) / (2 * W), 0, 1);
        ve(P);
      } else if (cu.kieu === "keo") {
        const g = gioiHan(s, cu.sx + dx, cu.sy + dy);
        tx = g.x; ty = g.y;
        apZoom();
      }
    }

    function vanToc(ds) {   // tốc độ ngang trong khoảng 90ms cuối
      if (ds.length < 2) return 0;
      const cuoi = ds[ds.length - 1];
      let dau = ds[0];
      for (const d of ds) if (cuoi.t - d.t <= 90) { dau = d; break; }
      const dt = cuoi.t - dau.t;
      return dt > 0 ? (cuoi.x - dau.x) / dt : 0;
    }

    function chamMot(x, y) {   // chạm nhẹ 1 cái (không kéo)
      const bay = performance.now();
      const doi = chamTruoc && bay - chamTruoc.t < 320 && Math.hypot(x - chamTruoc.x, y - chamTruoc.y) < 40;
      if (s > 1.01) {           // đang phóng to: chạm 2 lần thì thu về
        if (doi) { chayZoom(1, 0, 0, 260); chamTruoc = null; } else chamTruoc = { t: bay, x, y };
        return;
      }
      if (x < Rw * 0.3) { chamTruoc = null; truoc(); return; }
      if (x > Rw * 0.7) { chamTruoc = null; sau(); return; }
      if (doi) { zoomQuanh(ZOOM_CHAM_DOI, x, y, 280); chamTruoc = null; } else chamTruoc = { t: bay, x, y };
    }

    function nhacTay(e) {
      if (!cham.has(e.pointerId)) return;
      cham.delete(e.pointerId);
      if (!cu) return;
      if (cu.kieu === "chum") {
        if (cham.size === 1) {   // nhấc 1 ngón: ngón còn lại kéo tiếp
          const [q] = [...cham.values()];
          cu = { kieu: s > 1.01 ? "keo" : "bo", x0: q.x, y0: q.y, sx: tx, sy: ty, ds: [] };
          if (s <= 1.01) chotZoom();
        } else if (cham.size === 0) { cu = null; chotZoom(); }
        return;
      }
      if (cham.size > 0) return;
      const viec = cu;
      cu = null;
      if (viec.kieu === "cho" && e.type === "pointerup") chamMot(viec.x0, viec.y0);
      else if (viec.kieu === "lat") thaLat(e.type === "pointerup" ? vanToc(viec.ds) : 0);
      else if (viec.kieu === "keo") chotZoom();
    }

    khung.addEventListener("pointerdown", xuongTay);
    khung.addEventListener("pointermove", diTay);
    khung.addEventListener("pointerup", nhacTay);
    khung.addEventListener("pointercancel", nhacTay);
    // Safari trên iPhone: chặn trình duyệt tự phóng to cả trang khi chụm 2 ngón
    const chan = (e) => e.preventDefault();
    khung.addEventListener("gesturestart", chan);
    khung.addEventListener("gesturechange", chan);
    khung.addEventListener("touchmove", chan, { passive: false });
    khung.addEventListener("contextmenu", chan);

    /* ---------- Khởi động ---------- */
    let henBoTri = 0;
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => {
      cancelAnimationFrame(henBoTri);
      henBoTri = requestAnimationFrame(boTri);
    }) : null;
    if (ro) ro.observe(khung);
    else window.addEventListener("resize", boTri);

    datAnh(ruot1, i);
    datAnh(duoi, i + 1 < n ? i + 1 : -1);
    taiTruoc(i);
    boTri();

    this.sau = sau;
    this.truoc = truoc;
    this.toi = toi;
    this.phongTo = phongTo;
    Object.defineProperty(this, "trang", { get: () => i });
    Object.defineProperty(this, "dangZoom", { get: () => s > 1.01 });
    this.huy = function () {
      dungChay(false);
      cancelAnimationFrame(hhZoom);
      cancelAnimationFrame(henBoTri);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", boTri);
      khung.remove();
      kho.clear();
    };
  };
})();
