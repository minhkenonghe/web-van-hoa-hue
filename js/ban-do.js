/* Bản đồ số
   - Cờ đỏ: địa danh của nhóm (data/dia-danh.js). Cờ tím: nhật ký người dùng (data/nhat-ky.js).
   - Bấm cờ đỏ → thẻ địa danh. Thẻ thông tin chính là 2 trang sách của bài có địa danh đó.
     Bấm cờ tím → thẻ là các bức thư nhật ký viết về nơi đó (nhiều bài thì hiện đủ).
   - "Xem 360°" → cảnh 360° nhúng từ Google Maps. Một nơi có thể có nhiều cảnh, bấm ‹ › để chuyển.
     Nơi chưa có 360° mà có ảnh tư liệu thì nút thành "Xem ảnh tư liệu".
   - "Ảnh xưa và nay": 2 ảnh cùng góc chồng lên nhau, kéo vạch giữa để so (mục xuaNay trong data/dia-danh.js).
     Nơi nào có thì cờ mang nhãn vàng "Xưa nay", đầu thẻ có ảnh xem trước, thanh lọc có nút "Xưa và nay".
   - Nút định vị → chấm xanh chỗ mình đứng, báo địa danh gần nhất.
   - Con lăn chuột, touchpad: phóng to trôi mượt (xem cuonMuot bên dưới).
   Mở thẳng một địa danh: ban-do.html#lang-minh-mang · mở luôn cảnh 360°: ban-do.html#xem-360-lang-minh-mang
   · mở luôn video: ban-do.html#xem-video-dien-hon-chen · ảnh xưa và nay: ban-do.html#xem-xua-nay-lang-minh-mang
*/
(function () {
  const DIA_DANH = window.DIA_DANH || [];
  const NHAT_KY = window.NHAT_KY || [];
  const BOOKS = window.BOOKS || {};

  const TAM_HUE = L.latLng(16.4637, 107.5909); // trung tâm Huế (quanh cầu Trường Tiền)
  const BAN_KINH = 20000;                       // phần lớn địa danh nằm trong 20 km quanh trung tâm

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  // Biểu tượng nhỏ (vẽ bằng nét, đổi màu theo chữ)
  const net = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    dd: net('<path d="M3 9l9-5 9 5M5 9v10M19 9v10M9.5 19v-5h5v5M3 20h18"/>'),                       // địa danh: cổng thành
    sach: net('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>'), // quyển sách
    nk: net('<path d="M6 3h11a2 2 0 0 1 2 2v16H8a2 2 0 0 1-2-2zM10 8h5M10 12h5"/>'),                  // nhật ký: cuốn sổ
    tat: net('<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/>')
  };
  const ICON_360 = net('<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 3a4 9 0 0 1 0 18 4 9 0 0 1 0-18"/>');
  const ICON_ANH = net('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>');
  const ICON_VIDEO = net('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/>');
  const ICON_XUA = net('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 3v18M6.5 12h2.5M15 12h2.5"/>');
  const ICON_VI_TRI = net('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>');

  /* ---------- Cảnh 360° và ảnh tư liệu ---------- */
  // Mức phóng mặc định của Google Maps (góc nhìn khoảng 75°). Mã nhúng nào có số nhỏ hơn (góc quá rộng,
  // hình méo, kéo nhẹ đã xoay xa) thì nâng lên mức này cho dễ xem.
  const ZOOM_360 = 0.7820865974627469;

  // Lấy đường dẫn nhúng từ đoạn <iframe ...> Google Maps (hoặc dán thẳng đường dẫn). Chỉ nhận link nhúng Google Maps.
  function link360(s) {
    const m = String(s || "").match(/src="([^"]+)"/);
    const url = (m ? m[1] : String(s || "")).trim().replace(/&amp;/g, "&");
    if (!url.startsWith("https://www.google.com/maps/embed")) return "";
    return url.replace(/!5f([\d.]+)/, (_, z) => "!5f" + Math.max(Number(z) || 0, ZOOM_360));
  }

  // Các cảnh của một địa danh: cảnh 360° trước, ảnh tư liệu, video, rồi ảnh xưa và nay
  function dsCanh(d) {
    const ds360 = Array.isArray(d.xem360) ? d.xem360 : (d.xem360 ? [d.xem360] : []);
    const canh = ds360
      .map((x) => (typeof x === "string" ? { ten: "", nhung: x } : x))
      .map((x) => ({ loai: "360", ten: x.ten || "", link: link360(x.nhung) }))
      .filter((x) => x.link);
    (d.anh || []).forEach((a) => {
      const x = typeof a === "string" ? { src: a } : a;
      if (x.src) canh.push({ loai: "anh", ten: x.moTa || "", src: x.src, nguon: x.nguon || "" });
    });
    // Video YouTube: chỉ nhận mã video 11 ký tự cho chắc ăn
    (d.video || []).forEach((v) => {
      if (/^[\w-]{11}$/.test(v.youtube || "")) canh.push({ loai: "video", ten: v.ten || "", yt: v.youtube, nguon: v.nguon || "" });
    });
    (d.xuaNay || []).forEach((x) => {
      if (x.xua && x.nay) canh.push({ loai: "xua", ten: x.ten || "", xua: x.xua, nay: x.nay, tiLe: x.tiLe || 1.5, nguon: x.nguon || "" });
    });
    return canh;
  }

  /* ---------- Dữ liệu cờ ---------- */
  const coDo = DIA_DANH.map((d) => {
    const canh = dsCanh(d);
    return {
      ...d, loai: "do", canh, co360: canh.some((x) => x.loai === "360"), coXua: canh.some((x) => x.loai === "xua"),
      nk: NHAT_KY.filter((b) => b.maDiaDanh && b.maDiaDanh === d.id)
    };
  });

  // Nhật ký không thuộc cờ đỏ nào → gom theo địa danh thành cờ tím
  const nhomTim = {};
  NHAT_KY.forEach((b) => {
    if (coDo.some((d) => d.id === b.maDiaDanh) || !Array.isArray(b.toaDo)) return;
    const k = b.maDiaDanh || b.id;
    if (!nhomTim[k]) nhomTim[k] = { id: k, loai: "tim", ten: b.diaDanh, toaDo: b.toaDo, canh: [], nk: [] };
    nhomTim[k].nk.push(b);
  });
  const tatCaCo = [...coDo, ...Object.values(nhomTim)];

  /* ---------- Bản đồ và 2 lớp nền ---------- */
  // Vùng được kéo tới: 20 km quanh trung tâm, nới thêm cho đủ mọi cờ (có nơi xa hơn, như khu Nguyễn Tri Phương)
  const vungBanDo = TAM_HUE.toBounds(BAN_KINH * 2);
  if (tatCaCo.length) vungBanDo.extend(L.latLngBounds(tatCaCo.map((c) => c.toaDo)));
  const vungGioiHan = vungBanDo.pad(0.3);

  const khungMap = document.getElementById("ban-do");
  /* Vặn 2 ngón: phải vặn quá GOC_MO_XOAY độ mới bắt đầu xoay, để lúc chỉ muốn chụm phóng to thì bản đồ không lắc theo tay.
     Phải sửa bộ cử chỉ của thư viện TRƯỚC khi tạo bản đồ, vì bản đồ gắn hàm nghe ngay lúc được tạo. */
  const GOC_MO_XOAY = 12;
  const TG = L.Map.TouchGestures && L.Map.TouchGestures.prototype;
  if (TG && !TG._coNguong) {
    TG._coNguong = true;
    const batDauGoc = TG._onTouchStart, diGoc = TG._onTouchMove, ketGoc = TG._onTouchEnd;
    const gocHaiNgon = (m, e) => {
      const v = m.mouseEventToContainerPoint(e.touches[0]).subtract(m.mouseEventToContainerPoint(e.touches[1]));
      return { v, a: Math.atan2(v.y, v.x) };
    };
    TG._onTouchStart = function (e) {
      batDauGoc.call(this, e);
      this._choXoay = false;
      if (this._rotating && e.touches && e.touches.length === 2) {
        this._rotating = false;          // chưa xoay vội, chờ vặn đủ góc
        this._choXoay = true;
        this._gocDau = gocHaiNgon(this._map, e).a;
      }
    };
    TG._onTouchMove = function (e) {
      if (this._choXoay && e.touches && e.touches.length === 2) {
        const { v, a } = gocHaiNgon(this._map, e);
        let d = (a - this._gocDau) * 180 / Math.PI;
        d = ((d + 540) % 360) - 180;
        if (Math.abs(d) > GOC_MO_XOAY) {
          // Bắt đầu xoay từ đúng chỗ này, không giật một phát bằng góc đã vặn
          this._choXoay = false;
          this._rotating = true;
          this._startTheta = Math.atan(v.x / v.y);
          this._startBearing = this._map.getBearing() + (v.y < 0 ? 180 : 0);
        }
      }
      return diGoc.call(this, e);
    };
    // Thư viện quên gỡ bộ nghe khi chạm 2 ngón mà không kéo; để lâu chồng lên nhau làm bản đồ chậm dần
    TG._onTouchEnd = function () {
      const keo = this._moved && (this._zooming || this._rotating);
      ketGoc.apply(this, arguments);
      this._choXoay = false;
      this._zooming = this._rotating = false;
      if (!keo) {
        L.DomEvent.off(document, "touchmove", this._onTouchMove, this)
          .off(document, "touchend touchcancel", this._onTouchEnd, this);
      }
    };
  }

  const map = L.map(khungMap, {
    zoomControl: false,
    minZoom: 10, maxZoom: 19,
    zoomSnap: 0,               // không ép về số nguyên sau khi chụm 2 ngón → hết cú giật cuối
    zoomDelta: 1,              // nút + và − vẫn mỗi lần 1 nấc
    scrollWheelZoom: false,    // tắt kiểu cuộn nhảy nấc của Leaflet, dùng cuonMuot() bên dưới
    inertiaDeceleration: 2400, // kéo rồi thả tay: bản đồ trôi thêm một đoạn rồi dừng êm
    maxBounds: vungGioiHan,
    maxBoundsViscosity: 0.8,
    // Xoay bản đồ (thư viện leaflet-rotate): điện thoại vặn 2 ngón, máy tính giữ chuột phải hoặc Shift rồi kéo
    rotate: true,
    touchRotate: true,
    rotateControl: false,      // dùng nút la bàn tự làm bên dưới
    shiftKeyRotate: false,     // con lăn chuột chỉ để phóng to (xem cuonMuot)
    compassBearing: false,
    bearing: 0
  });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  // Thư viện xoay tải được thì mới bật các phần xoay; không tải được thì bản đồ vẫn chạy như cũ
  const coXoay = typeof map.setBearing === "function" && !!map._rotate;
  // Đổi một đoạn dịch chuyển trên màn hình sang hướng của bản đồ (khi bản đồ đang xoay)
  const theoHuongBanDo = (p) => (coXoay && map._bearing ? p.rotate(-map._bearing) : p);

  // Giữ sẵn nhiều ô ảnh quanh khung nhìn và tải ảnh ngay cả khi đang kéo → đỡ thấy ô trống
  const NEN = { keepBuffer: 4, updateWhenIdle: false };
  const nenVeTinh = L.layerGroup([
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      ...NEN, maxNativeZoom: 18, maxZoom: 19, attribution: "Ảnh vệ tinh © Esri, Maxar, Earthstar Geographics"
    }),
    // Lớp chữ tên địa phương phủ lên ảnh vệ tinh cho dễ định hướng
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
      ...NEN, maxNativeZoom: 18, maxZoom: 19
    })
  ]);
  // Bản đồ đường phố lấy của Esri (cùng nơi với ảnh vệ tinh), có tên đường, tên phường tiếng Việt.
  // Không dùng tile.openstreetmap.org: nhiều nhà mạng ở Việt Nam chặn tên miền này nên bản đồ ra toàn ô trống.
  const nenDuongPho = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    ...NEN, maxNativeZoom: 18, maxZoom: 19, attribution: "Bản đồ © Esri, HERE, Garmin, USGS, © OpenStreetMap contributors và cộng đồng GIS"
  });

  let nenDangDung = null;
  function doiNen(loai) {
    if (nenDangDung) map.removeLayer(nenDangDung);
    nenDangDung = loai === "duong" ? nenDuongPho : nenVeTinh;
    nenDangDung.addTo(map);
    document.querySelectorAll("[data-nen]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.nen === loai)));
  }
  doiNen("ve-tinh");

  L.control.zoom({ position: "bottomright", zoomInTitle: "Phóng to", zoomOutTitle: "Thu nhỏ" }).addTo(map);

  // Nút "Tôi đang ở đâu" (đặt trên nút phóng to/thu nhỏ)
  const NutViTri = L.Control.extend({
    onAdd() {
      const nut = L.DomUtil.create("button", "bd-vi-tri");
      nut.type = "button";
      nut.title = "Tôi đang ở đâu";
      nut.setAttribute("aria-label", "Tôi đang ở đâu");
      nut.innerHTML = ICON_VI_TRI;
      L.DomEvent.disableClickPropagation(nut);
      L.DomEvent.on(nut, "click", timViTri);
      return nut;
    }
  });
  const nutViTri = new NutViTri({ position: "bottomright" }).addTo(map).getContainer();

  /* ---------- Phóng to bằng con lăn chuột / touchpad: trôi mượt như Google Maps ----------
     Leaflet mặc định nhảy từng nấc nguyên (14 → 15 → 16), vuốt touchpad nhẹ cũng nhảy cả nấc nên thấy giật, quá nhạy.
     Ở đây mỗi lần cuộn chỉ cộng dồn "mức zoom cần tới", còn bản đồ thì trôi dần tới đó qua từng khung hình.
     Chỗ nằm dưới con trỏ chuột đứng yên trong lúc phóng.
     Muốn nhạy hơn: tăng NHAY_CUON hoặc NHAY_CHUM. Muốn trôi lâu hơn: giảm DO_TRON. */
  const NHAY_CUON = 1 / 220;  // cuộn con lăn, vuốt 2 ngón: khoảng 220px cuộn = 1 nấc zoom (1 nấc con lăn ≈ nửa nấc zoom)
  const NHAY_CHUM = 1 / 70;   // chụm, xòe 2 ngón trên touchpad: ngón xòe gấp đôi = 1 nấc zoom
  const DO_TRON = 0.16;       // mỗi khung hình đi 16% quãng còn lại → chậm dần rồi dừng êm

  let dungCuon = () => {};
  (function cuonMuot() {
    let dich = 0, neo = null, chuot = null, tron = DO_TRON, dangChay = false, raf = 0, truoc = 0;

    khungMap.addEventListener("wheel", (e) => {
      e.preventDefault();                          // không cuộn cả trang
      if (map._animatingZoom) return;              // đang chạy hiệu ứng của nút + − thì bỏ qua
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 32;              // Firefox tính theo dòng
      else if (e.deltaMode === 2) d *= 400;        // tính theo trang
      else if (d && d % 4.000244140625 === 0) d *= 25; // Chrome, Safari trên máy Mac + chuột thường báo số rất nhỏ
      if (!d) return;
      const dz = -d * (e.ctrlKey ? NHAY_CHUM : NHAY_CUON);
      if (!dangChay) batDau();
      tron = e.ctrlKey ? DO_TRON * 2 : DO_TRON;   // chụm 2 ngón: bám tay hơn
      dich = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), dich + Math.max(-1, Math.min(1, dz))));
      chuot = map.mouseEventToContainerPoint(e);
      neo = map.containerPointToLatLng(chuot);
    }, { passive: false });

    function batDau() {
      map._stop();                   // dừng đà kéo hoặc hiệu ứng bay đang chạy
      dangChay = true;
      dich = map.getZoom();
      map._moveStart(true, false);   // báo cho các lớp bản đồ: bắt đầu phóng
      truoc = performance.now();
      raf = requestAnimationFrame(chay);
    }

    function chay(t) {
      const dt = Math.min(50, Math.max(1, t - truoc));
      truoc = t;
      const z = map.getZoom();
      const buoc = 1 - Math.pow(1 - tron, dt / 16.7);  // máy 60 hay 120 khung hình/giây đều trôi như nhau
      let zMoi = z + (dich - z) * buoc;
      if (Math.abs(dich - zMoi) < 0.002) zMoi = dich;
      // Tính tâm mới sao cho điểm dưới con trỏ đứng yên (bản đồ đang xoay thì đổi hướng đoạn lệch theo)
      const lech = theoHuongBanDo(chuot.subtract(map.getSize().divideBy(2)));
      const tam = map._limitCenter(map.unproject(map.project(neo, zMoi).subtract(lech), zMoi), zMoi, map.options.maxBounds);
      map._move(tam, zMoi, { pinch: true, round: false }); // cùng cách Leaflet làm khi chụm 2 ngón trên điện thoại
      if (zMoi === dich) { ketThuc(); return; }
      raf = requestAnimationFrame(chay);
    }

    function ketThuc() {
      dangChay = false;
      map.fire("zoom");      // để lớp ảnh nền tải đúng độ nét của mức zoom mới
      map._moveEnd(true);
    }

    // Đang trôi mà người dùng kéo bản đồ, bấm nút + −, hay bản đồ tự bay tới cờ → dừng trôi
    dungCuon = () => { if (dangChay) { cancelAnimationFrame(raf); ketThuc(); } };
    map.on("dragstart", dungCuon);
    map.on("zoomanim", () => { if (dangChay) { cancelAnimationFrame(raf); dangChay = false; } });
  })();

  /* ---------- Xoay bản đồ như Google Maps ----------
     - Điện thoại: đặt 2 ngón rồi vặn (ngưỡng GOC_MO_XOAY ở chỗ tạo bản đồ).
     - Máy tính: giữ chuột phải (hoặc giữ Shift + chuột trái) rồi kéo vòng quanh tâm bản đồ.
     - Nút la bàn hiện ra khi bản đồ đã xoay; bấm vào thì bản đồ quay mượt về hướng Bắc. */
  let nutLaBan = null;
  if (coXoay) {
    // Thư viện đã có bộ chụm + xoay riêng; tắt bộ chụm gốc của Leaflet để 2 bộ không cùng chạy (sẽ bị giật)
    map._handlers.forEach((h) => { if (h !== map.touchGestures && typeof h._onTouchStart === "function") h.disable(); });

    // Máy tính: chuột phải hoặc Shift + chuột trái, kéo vòng quanh tâm bản đồ
    (function keoXoay() {
      let dang = false, daXoay = false, gocTruoc = 0, xoayCho = 0, raf = 0;
      const gocChuot = (e) => {
        const c = map.getSize().divideBy(2), p = map.mouseEventToContainerPoint(e);
        return Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI;
      };
      khungMap.addEventListener("mousedown", (e) => {
        if (!(e.button === 2 || (e.button === 0 && e.shiftKey))) return;
        if (e.target.closest(".leaflet-control, .bd-co-boc")) return;
        e.preventDefault(); e.stopPropagation();          // không cho Leaflet kéo bản đồ cùng lúc
        dungCuon(); map.stop();
        dang = true; daXoay = false; xoayCho = 0;
        gocTruoc = gocChuot(e);
        khungMap.classList.add("dang-xoay");
      }, true);
      window.addEventListener("mousemove", (e) => {
        if (!dang) return;
        const g = gocChuot(e);
        let d = g - gocTruoc;
        d = ((d + 540) % 360) - 180;
        gocTruoc = g;
        xoayCho += d;
        if (Math.abs(xoayCho) > 0.05) daXoay = true;
        if (!raf) raf = requestAnimationFrame(() => {     // mỗi khung hình xoay một lần cho mượt
          raf = 0;
          map.setBearing(map.getBearing() + xoayCho);
          xoayCho = 0;
        });
      });
      window.addEventListener("mouseup", () => {
        if (!dang) return;
        dang = false;
        khungMap.classList.remove("dang-xoay");
      });
      // Không hiện menu chuột phải sau khi vừa kéo xoay
      khungMap.addEventListener("contextmenu", (e) => { if (daXoay) { e.preventDefault(); daXoay = false; } });
    })();

    // Nút la bàn: kim chỉ hướng Bắc, chỉ hiện khi bản đồ đang xoay
    const NutLaBan = L.Control.extend({
      onAdd() {
        const nut = L.DomUtil.create("button", "bd-la-ban an");
        nut.type = "button";
        nut.title = "Quay về hướng Bắc";
        nut.setAttribute("aria-label", "Quay bản đồ về hướng Bắc");
        nut.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l4.2 9.5H7.8z" fill="#C0090F"/><path d="M12 21.5L7.8 12h8.4z" fill="#B9B9B9"/></svg>';
        L.DomEvent.disableClickPropagation(nut);
        L.DomEvent.on(nut, "click", veHuongBac);
        return nut;
      }
    });
    nutLaBan = new NutLaBan({ position: "bottomright" }).addTo(map).getContainer();
    const kim = nutLaBan.querySelector("svg");
    map.on("rotate", () => {
      const b = map.getBearing();
      kim.style.transform = `rotate(${b}deg)`;
      nutLaBan.classList.toggle("an", Math.abs(((b + 180) % 360) - 180) < 0.5);
    });

    // Quay mượt về hướng Bắc theo đường ngắn nhất
    let rafBac = 0;
    function veHuongBac() {
      cancelAnimationFrame(rafBac);
      const dau = map.getBearing(), t0 = performance.now(), ms = 450;
      const quang = ((0 - dau + 540) % 360) - 180;
      const buoc = (t) => {
        const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        map.setBearing(dau + quang * e);
        if (k < 1) rafBac = requestAnimationFrame(buoc);
        else map.setBearing(0);
      };
      rafBac = requestAnimationFrame(buoc);
    }
  }

  /* ---------- Cờ ---------- */
  function hinhCo(c) {
    const so = c.loai === "do" ? c.nk.length : 0;
    return L.divIcon({
      className: "bd-co-boc",
      iconSize: [40, 52],
      iconAnchor: [20, 50],
      html: `<div class="bd-co ${c.loai}${c.co360 ? " co-360" : ""}">
          <svg class="bd-ghim" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50S3.5 33 3.5 20a16.5 16.5 0 0 1 33 0C36.5 33 20 50 20 50z"/></svg>
          <span class="bd-co-icon">${c.loai === "tim" ? ICON.nk : ICON.dd}</span>
          ${c.co360 ? '<span class="bd-co-360">360°</span>' : ""}
          ${c.coXua ? '<span class="bd-co-xua">Xưa nay</span>' : ""}
          ${so ? `<span class="bd-co-nk">${so}</span>` : ""}
          <span class="bd-co-ten">${esc(c.ten)}</span>
        </div>`
    });
  }

  tatCaCo.forEach((c) => {
    c.marker = L.marker(c.toaDo, { icon: hinhCo(c), title: c.ten, alt: c.ten, riseOnHover: true })
      .on("click", () => moThe(c))
      .addTo(map);
  });

  // Phóng to đủ gần thì hiện tên dưới mọi cờ
  const capNhatTen = () => khungMap.classList.toggle("hien-ten", map.getZoom() >= 15);
  map.on("zoom zoomend", capNhatTen);

  // Khung nhìn: mặc định ôm các cờ quanh trung tâm Huế (nơi xa thì kéo hoặc thu nhỏ để thấy)
  function omCo(ds, bay) {
    if (!ds.length) { map.setView(TAM_HUE, 13); return; }
    const vung = L.latLngBounds(ds.map((c) => c.toaDo));
    // Trên chừa chỗ thanh lọc + chiều cao cờ; điện thoại chừa thêm vì nút Vệ tinh | Bản đồ nằm dưới thanh lọc
    const tuyChon = { paddingTopLeft: [60, window.innerWidth <= 860 ? 168 : 120], paddingBottomRight: [60, 50], maxZoom: 15 };
    if (bay) map.flyToBounds(vung, { ...tuyChon, duration: 0.8 });
    else map.fitBounds(vung, tuyChon);
  }
  const coGanTam = () => {
    const gan = tatCaCo.filter((c) => map.distance(c.toaDo, TAM_HUE) <= BAN_KINH);
    return gan.length ? gan : tatCaCo;
  };

  /* ---------- Thanh lọc ---------- */
  const thanhLoc = document.getElementById("bd-loc");
  // Quân bỏ 3 mục Lịch sử, Văn hóa, Địa lý ngày 17/12/2026: chỉ còn địa danh trong bài học và nhật ký
  const dsLoc = [["tat", "Tất cả"], ["dd", "Địa danh"], ["xua", "Xưa và nay"], ["nk", "Nhật ký"]];
  thanhLoc.innerHTML = dsLoc.map(([ma, ten]) =>
    `<button type="button" data-loc="${ma}" aria-pressed="${ma === "tat"}">${ma === "xua" ? ICON_XUA : ICON[ma]}${ten}</button>`).join("");

  function locCo(ma) {
    const hien = [];
    tatCaCo.forEach((c) => {
      const ok = ma === "tat" || (ma === "nk" ? c.nk.length > 0 : ma === "xua" ? !!c.coXua : c.loai === "do");
      if (ok) { c.marker.addTo(map); hien.push(c); } else c.marker.remove();
    });
    thanhLoc.querySelectorAll("[data-loc]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.loc === ma)));
    if (coDangChon && !map.hasLayer(coDangChon.marker)) dongThe();
    if (!coDangChon) { dungCuon(); omCo(ma === "tat" ? coGanTam() : hien, true); } // đưa khung nhìn về đủ các cờ đang hiện
  }

  /* ---------- Trang sách của bài (thẻ thông tin) ---------- */
  function thongTinBai(c) {
    const sach = BOOKS[c.sach];
    if (!sach || !c.bai) return null;
    const i = sach.bai.findIndex((b) => b.ma === c.bai);
    if (i < 0) return null;
    return { sach, idSach: c.sach, i, bai: sach.bai[i] };
  }

  // Trang sách của bài (mỗi bài 1 trang, ảnh lấy từ PDF booklet). Bấm vào là mở booklet đúng trang đó.
  // Chưa gắn bài nào (bai: "") thì vẽ 2 trang chờ, ghi "slide đang cập nhật".
  function trangSach(c) {
    const tt = thongTinBai(c);
    if (!tt) {
      return `<div class="bd-trang-doi cho-slide" role="img" aria-label="Slide bài học về ${esc(c.ten)} đang cập nhật">
          <span class="bd-trang-mau"><b>Booklet</b><i>${esc(c.chuDe || c.ten)}</i><span class="o"></span><span class="dong"></span><span class="dong ngan"></span></span>
          <span class="bd-trang-mau"><i>Phiếu nhiệm vụ khám phá</i><span class="dong"></span><span class="dong"></span><span class="dong"></span><span class="dong ngan"></span></span>
          <span class="bd-trang-goi-y">Slide bài học đang cập nhật</span>
        </div>`;
    }
    const t = tt.bai.trang; // số in trên trang = số thứ tự ảnh (ảnh 01.jpg là bìa)
    const file = `assets/booklet/${tt.idSach}/${String(t + 1).padStart(2, "0")}.jpg`;
    return `<button type="button" class="bd-trang-bai" data-bd-sach="${esc(c.id)}" aria-label="Đọc bài ${esc(tt.bai.ten)} trong booklet">
        <span class="bd-trang-bai-anh"><img src="${file}" alt="${esc(tt.sach.cuon)}, trang ${t}: ${esc(tt.bai.ten)}" width="900" height="1278" loading="lazy"><span class="bd-trang-goi-y">Bấm để đọc</span></span>
        <span class="bd-trang-bai-chu"><small>${esc(tt.sach.cuon)} · Trang ${t}</small><b>${esc(tt.bai.ten)}</b></span>
      </button>`;
  }

  /* ---------- Thẻ địa danh ---------- */
  const the = document.getElementById("bd-the");
  let coDangChon = null, hengAn = 0;

  // Một bức thư nhật ký: dùng đúng cuốn sổ nhỏ của trang Nhật ký (js/nhat-ky.js). Bấm vào là mở sổ to.
  function bucThu(b) {
    if (window.SoNhoNhatKy) return SoNhoNhatKy(b);
    return `<p><a href="nhat-ky.html#${esc(b.id)}" data-mo-nk="${esc(b.id)}">${esc(b.diaDanh)}</a></p>`;
  }

  // Cảnh thuộc nút nào: nút video, nút ảnh xưa và nay, còn lại (360°, ảnh tư liệu) là nút chính
  const kieuCanh = (x) => (x.loai === "video" || x.loai === "xua" ? x.loai : "");

  // Nút xem cảnh: có 360° thì "Xem 360°", chỉ có ảnh thì "Xem ảnh tư liệu"; có video, ảnh xưa thì thêm nút
  function nutXem(c) {
    const loc = (k) => c.canh.filter((x) => kieuCanh(x) === k);
    const hinh = loc(""), video = loc("video"); // ảnh xưa và nay có ảnh xem trước riêng ở đầu thẻ (xemTruocXua)
    let html = "";
    if (hinh.length) {
      // Có thêm nút video thì 2 nút đứng cạnh nhau, nhãn phải ngắn cho khỏi xuống dòng
      const gon = video.length > 0;
      const so = hinh.length > 1 ? ` <small>(${hinh.length}${gon ? "" : c.co360 ? " cảnh" : " ảnh"})</small>` : "";
      html += c.co360
        ? `<button type="button" class="nut nut-chinh" data-bd-xem="${esc(c.id)}">${ICON_360}Xem 360°${so}</button>`
        : `<button type="button" class="nut nut-chinh" data-bd-xem="${esc(c.id)}">${ICON_ANH}${gon ? "Xem ảnh" : "Xem ảnh tư liệu"}${so}</button>`;
    }
    if (video.length) {
      html += `<button type="button" class="nut ${hinh.length ? "nut-vien" : "nut-chinh"}" data-bd-xem="${esc(c.id)}" data-bd-kieu="video">${ICON_VIDEO}Xem video${video.length > 1 ? ` <small>(${video.length})</small>` : ""}</button>`;
    }
    return html;
  }

  // Ảnh xem trước "xưa và nay" ở đầu thẻ: vạch tự chạy qua lại cho thấy ngay là so được 2 thời. Bấm vào thì mở lớn.
  function xemTruocXua(c) {
    const ds = c.canh.filter((x) => x.loai === "xua");
    if (!ds.length) return "";
    const x = ds[0];
    return `<button type="button" class="bd-xt" data-bd-xem="${esc(c.id)}" data-bd-kieu="xua" aria-label="Mở ảnh xưa và nay">
        <span class="bd-xt-anh">
          <img src="${esc(x.nay.src)}" alt="" loading="lazy"><img class="xua" src="${esc(x.xua.src)}" alt="" loading="lazy">
          <i class="bd-xt-vach" aria-hidden="true"></i>
          <span class="bd-ss-nhan xua">Xưa</span><span class="bd-ss-nhan nay">Nay</span>
        </span>
        <span class="bd-xt-chu">${ICON_XUA}<b>Ảnh xưa và nay</b><small>${ds.length > 1 ? `${ds.length} cặp ảnh` : "Bấm để so"} →</small></span>
      </button>`;
  }

  function noiDungThe(c) {
    const dong = '<button class="bd-the-dong" type="button" aria-label="Đóng thẻ">×</button>';
    if (c.loai === "tim") {
      return `${dong}
        <span class="bd-nhan tim">${ICON.nk}Nhật ký trải nghiệm${c.nk.length > 1 ? ` · ${c.nk.length} bức thư` : ""}</span>
        <h2 id="bd-the-ten">${esc(c.ten)}</h2>
        <div class="bd-thu">${c.nk.map(bucThu).join("")}</div>`;
    }
    const tt = thongTinBai(c);
    const nhan = tt ? `${tt.sach.cuon} · Trang ${tt.bai.trang}` : "Địa danh";
    return `${dong}
      <span class="bd-nhan">${tt ? ICON.sach : ICON.dd}${esc(nhan)}</span>
      <h2 id="bd-the-ten">${esc(c.ten)}</h2>
      ${c.chuDe ? `<p class="bd-chu-de">${esc(c.chuDe)}</p>` : ""}
      ${c.diaChi ? `<p class="bd-dia-chi">${ICON.tat}<span>${esc(c.diaChi)}</span></p>` : ""}
      ${xemTruocXua(c)}
      ${trangSach(c)}
      <div class="bd-hang-nut">
        ${nutXem(c)}
        ${tt ? `<button type="button" class="nut nut-vien" data-bd-sach="${esc(c.id)}">Đọc trong booklet</button>` : ""}
      </div>
      ${c.canh.length ? "" : '<p class="bd-ghi">Ảnh tư liệu của nơi này đang cập nhật.</p>'}
      ${c.nk.length ? `<h3 class="bd-tieu-de-nho">Nhật ký tại đây (${c.nk.length})</h3><div class="bd-thu">${c.nk.map(bucThu).join("")}</div>` : ""}`;
  }

  function danhDauCo(c, bat) {
    const el = c && c.marker.getElement();
    if (el) el.querySelector(".bd-co").classList.toggle("dang-chon", bat);
  }

  function moThe(c) {
    clearTimeout(hengAn);
    danhDauCo(coDangChon, false);
    coDangChon = c;
    danhDauCo(c, true);
    the.innerHTML = noiDungThe(c);
    the.hidden = false;
    the.scrollTop = 0;
    requestAnimationFrame(() => the.classList.add("mo"));
    dichToi(c.toaDo);
  }

  function dongThe() {
    if (!coDangChon) return;
    danhDauCo(coDangChon, false);
    coDangChon = null;
    the.classList.remove("mo");
    hengAn = setTimeout(() => { the.hidden = true; }, 300);
  }

  // Bay tới cờ, chừa chỗ cho thẻ (điện thoại: thẻ ở dưới; máy tính: thẻ bên trái)
  function dichToi(toaDo) {
    dungCuon();
    const z = Math.max(map.getZoom(), 15);
    const dienThoai = window.innerWidth <= 860;
    const lech = theoHuongBanDo(dienThoai ? L.point(0, the.offsetHeight / 2) : L.point(-(the.offsetWidth + 16) / 2, 0));
    map.flyTo(map.unproject(map.project(toaDo, z).add(lech), z), z, { duration: 0.8 });
  }

  map.on("click", dongThe);

  /* ---------- Xem cảnh 360° (nhúng Google Maps) và ảnh tư liệu, toàn màn hình ---------- */
  let khung360 = null, dang360 = false, daGhi360 = false, coXem = null, soCanh = 0, dsXem = [];
  const phan = {}; // các phần trong khung xem, tìm một lần cho nhanh

  function tao360() {
    khung360 = document.createElement("div");
    khung360.className = "bd-360";
    khung360.hidden = true;
    khung360.setAttribute("role", "dialog");
    khung360.setAttribute("aria-modal", "true");
    khung360.setAttribute("aria-labelledby", "bd-360-ten");
    khung360.innerHTML = `
      <div class="bd-360-tren">
        <div class="bd-360-chu">
          <p class="bd-360-ten" id="bd-360-ten"></p>
          <p class="bd-360-phu"></p>
        </div>
        <div class="bd-360-chuyen" hidden>
          <button type="button" class="bd-360-lui" aria-label="Cảnh trước">‹</button>
          <span class="bd-360-so" aria-live="polite"></span>
          <button type="button" class="bd-360-toi" aria-label="Cảnh sau">›</button>
        </div>
        <button class="bd-dong-360" type="button" aria-label="Đóng">×</button>
      </div>
      <div class="bd-360-canh">
        <div class="bd-360-cho" aria-hidden="true"><span></span>Đang tải cảnh…</div>
        <iframe allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Cảnh 360° trên Google Maps"></iframe>
        <figure class="bd-360-anh" hidden><img alt=""><figcaption></figcaption></figure>
        <figure class="bd-360-video" hidden>
          <div class="bd-video-khung"><iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Video"></iframe></div>
          <figcaption></figcaption>
        </figure>
        <figure class="bd-360-xua" hidden>
          <div class="bd-ss">
            <img class="bd-ss-nay" alt="" draggable="false">
            <img class="bd-ss-xua" alt="" draggable="false">
            <button type="button" class="bd-ss-nhan xua" title="Xem trọn ảnh xưa"></button><button type="button" class="bd-ss-nhan nay" title="Xem trọn ảnh nay"></button>
            <span class="bd-ss-vach" aria-hidden="true"><i>‹ ›</i></span>
            <span class="bd-ss-goi-y" aria-hidden="true">‹ Kéo qua lại để so ›</span>
            <input type="range" min="0" max="100" step="1" aria-label="Kéo để so ảnh xưa và ảnh nay">
          </div>
          <figcaption><b></b><span></span></figcaption>
        </figure>
        <aside class="bd-the-noi" aria-label="Trang sách của địa danh"></aside>
      </div>`;
    document.body.appendChild(khung360);
    phan.ten = khung360.querySelector(".bd-360-ten");
    phan.phu = khung360.querySelector(".bd-360-phu");
    phan.chuyen = khung360.querySelector(".bd-360-chuyen");
    phan.so = khung360.querySelector(".bd-360-so");
    phan.iframe = khung360.querySelector("iframe");
    phan.anh = khung360.querySelector(".bd-360-anh");
    phan.video = khung360.querySelector(".bd-360-video");
    phan.iVideo = phan.video.querySelector("iframe");
    phan.xua = khung360.querySelector(".bd-360-xua");
    ganKeoSoSanh(phan.xua.querySelector(".bd-ss"));
    phan.theNoi = khung360.querySelector(".bd-the-noi");

    // Cảnh tải xong thì tắt vòng xoay "đang tải", hiện dần cảnh lên
    // (nghe ở pha bắt để vẫn nhận được khi khung nhúng được thay bằng khung mới, xem napKhung)
    khung360.addEventListener("load", (e) => {
      const el = e.target;
      if (el.tagName === "IMG" || (el.tagName === "IFRAME" && (el.getAttribute("src") || "about:blank") !== "about:blank")) {
        khung360.classList.add("da-tai");
      }
    }, true);
    khung360.querySelector(".bd-dong-360").addEventListener("click", dong360);
    khung360.querySelector(".bd-360-lui").addEventListener("click", () => hienCanh(soCanh - 1));
    khung360.querySelector(".bd-360-toi").addEventListener("click", () => hienCanh(soCanh + 1));
  }

  /* Ảnh xưa và nay: ảnh xưa nằm trên, chỉ hiện từ mép trái tới vạch. Kéo vạch là đổi biến --vt (0–100%).
     Dùng ngón tay, chuột hoặc phím mũi tên (ô trượt ẩn) đều được. */
  let datVach = () => {};
  function ganKeoSoSanh(o) {
    const truot = o.querySelector("input");
    datVach = (v, muot) => {
      const so = Math.max(0, Math.min(100, v));
      o.classList.toggle("muot", !!muot);
      o.style.setProperty("--vt", so + "%");
      truot.value = Math.round(so);
    };
    const theoTay = (e) => {
      const r = o.getBoundingClientRect();
      datVach((e.clientX - r.left) / r.width * 100);
    };
    // Bấm nhãn Xưa hoặc Nay: vạch trượt hết sang một bên để xem trọn ảnh đó
    o.querySelector(".bd-ss-nhan.xua").addEventListener("click", () => { datVach(100, true); o.classList.add("da-keo"); });
    o.querySelector(".bd-ss-nhan.nay").addEventListener("click", () => { datVach(0, true); o.classList.add("da-keo"); });
    o.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest(".bd-ss-nhan")) return;
      o.setPointerCapture(e.pointerId);
      o.classList.add("da-keo");   // đã biết kéo rồi thì cất dòng nhắc
      theoTay(e);
    });
    o.addEventListener("pointermove", (e) => { if (o.hasPointerCapture(e.pointerId)) theoTay(e); });
    truot.addEventListener("input", () => datVach(+truot.value));
  }

  /* Đổi trang trong khung nhúng (cảnh 360°, video) mà không thêm bước vào lịch sử trình duyệt.
     Gán src thẳng vào khung đã tải thì trình duyệt ghi thêm một bước: bấm × hoặc nút Quay lại
     sẽ lùi về cảnh/video trước thay vì đóng. Thay bằng khung mới thì không bị. */
  function napKhung(ten, url) {
    const cu = phan[ten];
    if ((cu.getAttribute("src") || "about:blank") === url) return;
    const moi = cu.cloneNode(false);
    moi.setAttribute("src", url);
    cu.replaceWith(moi);
    phan[ten] = moi;
  }

  function hienCanh(i) {
    const ds = dsXem, n = ds.length;
    soCanh = ((i % n) + n) % n;
    const canh = ds[soCanh];
    khung360.classList.remove("da-tai");
    khung360.classList.toggle("la-anh", canh.loai !== "360");
    // Đổi cảnh thì tắt video đang phát (nếu có)
    if (canh.loai !== "video") napKhung("iVideo", "about:blank");
    phan.video.hidden = canh.loai !== "video";
    phan.xua.hidden = canh.loai !== "xua";
    if (canh.loai === "360") {
      phan.anh.hidden = true;
      napKhung("iframe", canh.link);
      phan.phu.textContent = (canh.ten ? canh.ten + " · " : "") + "Ảnh 360°: Google Maps";
    } else if (canh.loai === "video") {
      phan.anh.hidden = true;
      napKhung("iframe", "about:blank");
      // youtube-nocookie: YouTube không ghi cookie theo dõi khi chưa bấm phát
      napKhung("iVideo", `https://www.youtube-nocookie.com/embed/${canh.yt}?rel=0&playsinline=1`);
      phan.iVideo.title = canh.ten || `Video về ${coXem.ten}`;
      phan.video.querySelector("figcaption").textContent = [canh.ten, canh.nguon && "Nguồn: " + canh.nguon + ", YouTube"].filter(Boolean).join(" · ");
      phan.phu.textContent = canh.nguon ? "Video: " + canh.nguon : "Video";
    } else if (canh.loai === "xua") {
      phan.anh.hidden = true;
      napKhung("iframe", "about:blank");
      const o = phan.xua.querySelector(".bd-ss"), q = (s) => phan.xua.querySelector(s);
      o.style.setProperty("--ti-le", canh.tiLe);
      [["xua", canh.xua], ["nay", canh.nay]].forEach(([k, a]) => {
        q(".bd-ss-" + k).src = a.src;
        q(".bd-ss-" + k).alt = `${canh.ten}, ${a.nam}`;
        q(".bd-ss-nhan." + k).textContent = (k === "xua" ? "Xưa" : "Nay") + " · " + a.nam;
      });
      q("figcaption b").textContent = canh.ten;
      q("figcaption span").textContent = canh.nguon;
      phan.phu.textContent = "Kéo vạch giữa ảnh để so xưa và nay";
      o.classList.remove("da-keo");
      // Mở ra thấy ảnh xưa trước, rồi vạch trôi về giữa cho người xem biết là kéo được
      datVach(100);
      requestAnimationFrame(() => requestAnimationFrame(() => datVach(50, true)));
    } else {
      napKhung("iframe", "about:blank");
      const img = phan.anh.querySelector("img");
      img.src = canh.src;
      img.alt = canh.ten || `Ảnh tư liệu ${coXem.ten}`;
      phan.anh.querySelector("figcaption").textContent = [canh.ten, canh.nguon].filter(Boolean).join(" · ");
      phan.anh.hidden = false;
      phan.phu.textContent = canh.ten ? canh.ten : "Ảnh tư liệu";
      if (img.complete && img.naturalWidth) khung360.classList.add("da-tai");
    }
    phan.chuyen.hidden = n < 2;
    phan.so.textContent = `${soCanh + 1}/${n}`;
  }

  // kieu: "video" chỉ lướt các video, "xua" chỉ lướt ảnh xưa và nay, "" lướt cảnh 360° và ảnh tư liệu
  const DUONG_DAN = { "": "#xem-360-", video: "#xem-video-", xua: "#xem-xua-nay-" };
  function mo360(id, ghiLichSu, kieu = "") {
    const c = coDo.find((x) => x.id === id);
    if (!c || !c.canh.length) return;
    dsXem = c.canh.filter((x) => kieuCanh(x) === kieu);
    if (!dsXem.length) dsXem = c.canh;
    if (!khung360) tao360();
    coXem = c;
    phan.ten.innerHTML = ICON.tat + esc(c.ten);
    hienCanh(0);

    // Trang sách nổi trên cảnh
    const trang = trangSach(c);
    // Điện thoại xem ảnh tư liệu: thu gọn trang sách lúc đầu cho khỏi che ảnh và dòng ghi nguồn ảnh
    // Xem video, ảnh xưa và nay thì thu gọn luôn trên mọi màn hình, để trang sách không che nút phát, không che ảnh
    const gonLucDau = kieuCanh(dsXem[0]) !== "" || (!c.co360 && matchMedia("(max-width: 600px)").matches);
    phan.theNoi.classList.toggle("thu-gon", gonLucDau);
    phan.theNoi.innerHTML = `
      <div class="bd-the-noi-dau">
        <span>${ICON.sach}Trang sách</span>
        <button class="bd-thu-gon" type="button" aria-expanded="${!gonLucDau}" aria-label="${gonLucDau ? "Mở trang sách" : "Thu gọn trang sách"}"></button>
      </div>
      <div class="bd-the-noi-than">
        ${trang}
        ${thongTinBai(c) ? `<button type="button" class="nut nut-chinh" data-bd-sach="${esc(c.id)}">Đọc trong booklet</button>` : ""}
      </div>`;

    khung360.hidden = false;
    document.documentElement.classList.add("dang-xem-360"); // ẩn bản đồ phía sau cho máy đỡ nặng
    dang360 = true;
    if (ghiLichSu) {
      history.pushState({ bd360: id }, "", (DUONG_DAN[kieu] || DUONG_DAN[""]) + id); // nút Quay lại của điện thoại sẽ đóng cảnh
      daGhi360 = true;
    }
    khung360.querySelector(".bd-dong-360").focus({ preventScroll: true });
  }

  function an360() {
    if (!khung360) return;
    khung360.hidden = true;
    napKhung("iframe", "about:blank"); // dừng tải cảnh 360°
    napKhung("iVideo", "about:blank"); // dừng video
    document.documentElement.classList.remove("dang-xem-360");
    dang360 = false;
    const nut = the.querySelector("[data-bd-xem]");
    if (nut) nut.focus({ preventScroll: true });
  }

  function dong360() {
    if (!dang360) return;
    if (daGhi360) { daGhi360 = false; history.back(); return; } // popstate bên dưới sẽ đóng
    an360();
    history.replaceState(null, "", location.pathname + location.search);
  }

  window.addEventListener("popstate", () => {
    if (dang360 && !/^#xem-(360|video|xua-nay)-/.test(location.hash)) { daGhi360 = false; an360(); }
  });

  /* ---------- Tôi đang ở đâu ---------- */
  const hopBao = document.getElementById("bd-bao");
  let hengBao = 0, chamToi = null, vongSaiSo = null;

  function bao(html, coGan) {
    clearTimeout(hengBao);
    hopBao.innerHTML = `<span>${html}</span>
      ${coGan ? `<button type="button" class="bd-bao-xem" data-bd-co="${esc(coGan.id)}">Xem</button>` : ""}
      <button type="button" class="bd-bao-dong" aria-label="Ẩn thông báo">×</button>`;
    hopBao.hidden = false;
    hengBao = setTimeout(() => { hopBao.hidden = true; }, 9000);
  }

  const km = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`);

  function timViTri() {
    if (!navigator.geolocation) { bao("Trình duyệt này không hỗ trợ định vị."); return; }
    nutViTri.classList.add("dang-tim");
    bao("Đang tìm vị trí của bạn…");
    map.locate({ enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  }

  map.on("locationfound", (e) => {
    nutViTri.classList.remove("dang-tim");
    if (!chamToi) {
      vongSaiSo = L.circle(e.latlng, { radius: e.accuracy, color: "#1A73E8", weight: 1, opacity: 0.4, fillOpacity: 0.12, interactive: false }).addTo(map);
      chamToi = L.marker(e.latlng, {
        icon: L.divIcon({ className: "bd-toi-boc", html: '<span class="bd-toi"></span>', iconSize: [22, 22] }),
        interactive: false, keyboard: false, zIndexOffset: 1000
      }).addTo(map);
    } else {
      chamToi.setLatLng(e.latlng);
      vongSaiSo.setLatLng(e.latlng).setRadius(e.accuracy);
    }

    if (!vungGioiHan.contains(e.latlng)) {
      bao(`Bạn đang ở ngoài vùng bản đồ, cách trung tâm Huế khoảng ${km(map.distance(e.latlng, TAM_HUE))}.`);
      return;
    }
    let gan = null, xaNhat = Infinity;
    tatCaCo.forEach((c) => {
      const d = map.distance(e.latlng, c.toaDo);
      if (d < xaNhat) { xaNhat = d; gan = c; }
    });
    dungCuon();
    map.flyTo(e.latlng, Math.max(map.getZoom(), 15), { duration: 0.8 });
    if (gan) bao(`Địa danh gần bạn nhất: <b>${esc(gan.ten)}</b>, cách khoảng ${km(xaNhat)}.`, gan);
  });

  map.on("locationerror", (e) => {
    nutViTri.classList.remove("dang-tim");
    bao(e.code === 1
      ? "Bạn chưa cho phép web dùng vị trí. Hãy bật định vị rồi bấm lại."
      : "Chưa lấy được vị trí. Bạn thử lại ở chỗ thoáng hơn nhé.");
  });

  /* ---------- Bấm nút (gom một chỗ) ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    let el;
    if ((el = t.closest("[data-loc]"))) locCo(el.dataset.loc);
    else if ((el = t.closest("[data-nen]"))) doiNen(el.dataset.nen);
    else if ((el = t.closest("[data-bd-xem]"))) mo360(el.dataset.bdXem, true, el.dataset.bdKieu || "");
    else if ((el = t.closest("[data-bd-sach]"))) {
      const c = coDo.find((x) => x.id === el.dataset.bdSach);
      if (c && thongTinBai(c) && window.MoSach) MoSach(c.sach, c.bai);
    }
    else if ((el = t.closest("[data-bd-co]"))) {
      hopBao.hidden = true;
      const c = tatCaCo.find((x) => x.id === el.dataset.bdCo);
      if (c) moThe(c);
    }
    else if (t.closest(".bd-the-dong")) dongThe();
    else if (t.closest(".bd-bao-dong")) hopBao.hidden = true;
    else if ((el = t.closest(".bd-thu-gon"))) {
      const thuGon = el.closest(".bd-the-noi").classList.toggle("thu-gon");
      el.setAttribute("aria-expanded", String(!thuGon));
      el.setAttribute("aria-label", thuGon ? "Mở trang sách" : "Thu gọn trang sách");
    }
  });

  // Esc: đóng cảnh 360° hoặc thẻ. Mũi tên trái/phải: chuyển cảnh.
  // Sách lật trang hay sổ nhật ký đang mở thì để chúng tự xử lý trước.
  window.addEventListener("keydown", (e) => {
    if (document.querySelector(".fb.mo") || document.documentElement.classList.contains("dang-xem-nk")) return;
    if (e.key === "Escape") { if (dang360) dong360(); else dongThe(); }
    else if (dang360 && dsXem.length > 1 && e.target.type !== "range" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      hienCanh(soCanh + (e.key === "ArrowRight" ? 1 : -1));
    }
  }, true);

  /* ---------- Khung nhìn ban đầu ---------- */
  omCo(coGanTam(), false);
  capNhatTen();

  // ban-do.html#lang-minh-mang → mở thẻ; #xem-360-lang-minh-mang → mở luôn cảnh 360°; #xem-video-dien-hon-chen → mở video
  // #xem-xua-nay-lang-minh-mang → mở ảnh xưa và nay
  function moTheoDiaChi() {
    const h = decodeURIComponent(location.hash.slice(1));
    const c = h && tatCaCo.find((x) => x.id === h || Object.values(DUONG_DAN).some((d) => d.slice(1) + x.id === h));
    if (!c) return;
    moThe(c);
    const kieu = Object.keys(DUONG_DAN).find((k) => h === DUONG_DAN[k].slice(1) + c.id);
    if (kieu !== undefined) mo360(c.id, false, kieu);
  }
  moTheoDiaChi();
  // Đổi phần sau dấu # khi đang ở trang này (bấm nút trong khung chat, sửa tay địa chỉ)
  window.addEventListener("hashchange", moTheoDiaChi);
})();
