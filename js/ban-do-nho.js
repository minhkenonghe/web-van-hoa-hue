/* Bản đồ số thu nhỏ ở trang chủ, ngay dưới Nhật ký trải nghiệm
   - Cờ đỏ: địa danh trong data/dia-danh.js. Cờ tím: nhật ký trong data/nhat-ky.js (cùng cách gom như ban-do.js).
   - Chỉ tải thư viện Leaflet và dữ liệu địa danh khi người xem cuộn tới gần, để trang chủ mở nhanh.
   - Bấm cờ → mở ban-do.html#<id>, trang bản đồ tự mở thẻ của nơi đó.
   - Không phóng to bằng con lăn chuột. Điện thoại: 1 ngón tay vẫn cuộn trang, 2 ngón để phóng to, thu nhỏ.
*/
(function () {
  const khung = document.getElementById("bdn-map");
  if (!khung) return;

  const LEAFLET = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/";
  const PHIEN_BAN = "57"; // trùng số ?v= của trang để lấy đúng file dữ liệu mới

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  // Biểu tượng mảng trong cờ, giống trang bản đồ
  const net = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    ls: net('<path d="M3 9l9-5 9 5M5 9v10M19 9v10M9.5 19v-5h5v5M3 20h18"/>'),
    vh: net('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>'),
    dl: net('<path d="M2 19l7-12 4 6 2.5-3.5L22 19z"/>'),
    nk: net('<path d="M6 3h11a2 2 0 0 1 2 2v16H8a2 2 0 0 1-2-2zM10 8h5M10 12h5"/>'),
    tat: net('<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/>')
  };

  function taiJs(src, sri) {
    return new Promise((xong, loi) => {
      const s = document.createElement("script");
      s.src = src;
      if (sri) { s.integrity = sri; s.crossOrigin = ""; }
      s.onload = xong; s.onerror = loi;
      document.head.appendChild(s);
    });
  }
  function taiCssLeaflet() {
    if (document.querySelector('link[href*="leaflet.css"]')) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = LEAFLET + "leaflet.css";
    l.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    l.crossOrigin = "";
    // Đặt trước css/style.css để kiểu cờ của web đè lên kiểu mặc định của Leaflet
    const dau = document.querySelector('link[href*="css/style.css"]');
    document.head.insertBefore(l, dau || null);
  }

  let daBatDau = false;
  function batDau() {
    if (daBatDau) return;
    daBatDau = true;
    taiCssLeaflet();
    Promise.all([
      window.L ? null : taiJs(LEAFLET + "leaflet.js", "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="),
      window.DIA_DANH ? null : taiJs("data/dia-danh.js?v=" + PHIEN_BAN)
    ]).then(veBanDo).catch(() => {
      khung.innerHTML = '<div class="bdn-cho">Chưa tải được bản đồ. Bấm “Mở bản đồ số” để xem.</div>';
    });
  }

  function hinhCo(c) {
    return L.divIcon({
      className: "bd-co-boc",
      iconSize: [40, 52],
      iconAnchor: [20, 50],
      html: `<div class="bd-co ${c.loai}${c.co360 ? " co-360" : ""}">
          <svg class="bd-ghim" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50S3.5 33 3.5 20a16.5 16.5 0 0 1 33 0C36.5 33 20 50 20 50z"/></svg>
          <span class="bd-co-icon">${ICON[c.mang] || ICON.tat}</span>
          ${c.co360 ? '<span class="bd-co-360">360°</span>' : ""}
          ${c.soNk ? `<span class="bd-co-nk">${c.soNk}</span>` : ""}
          <span class="bd-co-ten">${esc(c.ten)}</span>
        </div>`
    });
  }

  function veBanDo() {
    const dsNk = window.NHAT_KY || [];
    const coDo = (window.DIA_DANH || []).filter((d) => Array.isArray(d.toaDo)).map((d) => ({
      id: d.id, ten: d.ten, mang: d.mang, toaDo: d.toaDo, loai: "do",
      co360: Array.isArray(d.xem360) ? d.xem360.length > 0 : !!d.xem360,
      soNk: dsNk.filter((b) => b.maDiaDanh && b.maDiaDanh === d.id).length
    }));
    // Nhật ký không thuộc cờ đỏ nào → gom theo địa danh thành cờ tím
    const nhomTim = {};
    dsNk.forEach((b) => {
      if (coDo.some((c) => c.id === b.maDiaDanh) || !Array.isArray(b.toaDo)) return;
      const k = b.maDiaDanh || b.id;
      if (!nhomTim[k]) nhomTim[k] = { id: k, ten: b.diaDanh, mang: "nk", toaDo: b.toaDo, loai: "tim", co360: false, soNk: 0 };
    });
    const tatCa = [...coDo, ...Object.values(nhomTim)];

    const dienThoai = L.Browser.mobile;
    khung.innerHTML = "";
    const map = L.map(khung, {
      scrollWheelZoom: false,      // cuộn chuột qua bản đồ thì trang vẫn cuộn
      dragging: !dienThoai,        // điện thoại: 1 ngón tay để cuộn trang, không kéo bản đồ
      zoomControl: !dienThoai,     // điện thoại phóng to bằng 2 ngón
      zoomSnap: 0.25,
      minZoom: 9, maxZoom: 18
    });
    L.layerGroup([
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxNativeZoom: 18, maxZoom: 18, attribution: "Ảnh vệ tinh © Esri, Maxar, Earthstar Geographics"
      }),
      // Lớp chữ tên địa phương phủ lên ảnh vệ tinh
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
        maxNativeZoom: 18, maxZoom: 18
      })
    ]).addTo(map);
    map.attributionControl.setPrefix(false);

    tatCa.forEach((c) => {
      L.marker(c.toaDo, { icon: hinhCo(c), title: c.ten, alt: c.ten, riseOnHover: true })
        .on("click", () => { location.href = "ban-do.html#" + encodeURIComponent(c.id); })
        .addTo(map);
    });

    // Vừa khung để thấy đủ mọi cờ
    if (tatCa.length) map.fitBounds(L.latLngBounds(tatCa.map((c) => c.toaDo)), { padding: [56, 56] });
    else map.setView([16.4637, 107.5909], 12);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((muc, theoDoi) => {
      if (muc[0].isIntersecting) { theoDoi.disconnect(); batDau(); }
    }, { rootMargin: "500px 0px" }).observe(khung);
  } else {
    batDau();
  }
})();
