/* Hoạt động của nhóm: vẽ bài fanpage từ data/hoat-dong.js vào khung bên phải banner trang chủ
   - <div data-hoat-dong></div>: danh sách bài, mới nhất ở trên. Mỗi bài có ảnh (nằm trọn, không cắt),
     nhãn, ngày, tên bài và một đoạn chữ lấy từ bài Facebook, cuối đoạn là "Xem thêm".
   - Thanh trượt tự chạy: cứ 3 giây lướt sang bài kế.
     Máy tính: luôn thấy 3 bài, cột bài lướt lên từng bài. Điện thoại: thẻ ngang lướt sang trái.
     Rê chuột vào khung (máy tính) hoặc chạm vào thẻ (điện thoại) thì dừng.
   - Bấm một bài → khung xem lớn: ảnh hoặc video kèm toàn bộ chữ của bài.
   - Bài nhiều ảnh (mục album): thẻ ghép 3 ảnh đầu như Facebook, ô cuối ghi "+12";
     khung xem có ảnh lớn, nút ‹ ›, vuốt ngang trên điện thoại, phím ← → và dải ảnh nhỏ bên dưới.
     Video chỉ tải khi mở khung, nên trang chủ vẫn nhẹ; ảnh nằm sẵn trong web nên hiện ngay.
   - Đường dẫn mở thẳng một bài: index.html#hd-05
*/
(function () {
  const dsGoc = window.HOAT_DONG || [];
  const SO_BAI = 5;      // số bài hiện trên trang chủ
  const GIAY = 3000;     // thời gian giữa 2 lần trượt (mili giây)
  const SO_HIEN = 3;     // máy tính: số bài luôn thấy trong khung

  // Số chữ của đoạn trích: khung càng hẹp càng ít chữ để vừa 2 dòng
  const SO_CHU = matchMedia("(max-width: 860px)").matches ? 80
               : matchMedia("(max-width: 1100px)").matches ? 60 : 90;

  // Mọi nút "fanpage" dùng chung một link, mở tab mới
  document.querySelectorAll("[data-fanpage]").forEach((a) => {
    a.href = window.FANPAGE || "#";
    a.target = "_blank";
    a.rel = "noopener";
  });

  const khungDs = document.querySelector("[data-hoat-dong]");
  if (!khungDs || !dsGoc.length) return;

  // Trong file dữ liệu bài mới để cuối → đảo lại để bài mới nhất lên đầu
  const ds = dsGoc.slice().reverse();

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const ICON_PHAT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  const doanVan = (b) => String(b.noiDung || "").split(/\n+/).map((d) => d.trim()).filter(Boolean);

  // Đoạn trích trên thẻ: nối các đoạn đầu của bài (bỏ dòng có link, dòng kết thúc bằng ":"),
  // cắt ở khoảng trắng gần soChu ký tự nhất. cat = true nghĩa là chữ đã bị cắt bớt.
  function trichNgan(b, soChu) {
    const chu = doanVan(b).filter((d) => !/https?:\/\//.test(d) && !/:$/.test(d)).join(" ");
    if (chu.length <= soChu) return { chu, cat: false };
    const doan = chu.slice(0, soChu);
    return { chu: doan.slice(0, doan.lastIndexOf(" ")).replace(/[\s,.;:!?–-]+$/, ""), cat: true };
  }
  // Chữ có link → link bấm được
  const coLink = (s) => esc(s).replace(/https?:\/\/[^\s<]+/g,
    (u) => `<a class="hd-lien-ket" href="${u}" target="_blank" rel="noopener">${u}</a>`);

  // Nút riêng (ví dụ "Đăng ký") tự ẩn khi đã qua hạn cuối
  function conHan(nut) {
    if (!nut || !nut.link) return false;
    const m = String(nut.hanCuoi || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return !m || new Date() <= new Date(+m[3], m[2] - 1, +m[1], 23, 59, 59);
  }
  const nutRieng = (b, them = "") => conHan(b.nut)
    ? `<a class="nut nut-chinh hd-nut" href="${esc(b.nut.link)}" target="_blank" rel="noopener"${them}>${esc(b.nut.chu)} ↗</a>`
    : "";

  // Link nhúng video: Facebook (video, reel) hoặc YouTube. autoplay vì người xem đã bấm phát.
  function linkNhung(u) {
    const yt = String(u).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
    return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(u) + "&show_text=false&autoplay=true&width=1280";
  }

  // Nhãn nhỏ trên thẻ ("Sự kiện", "Thông báo"...). Không ghi thì hiện "Ảnh"/"Video"
  const nhan = (b) => b.nhan || (b.loai === "video" ? "Video" : "Ảnh");

  // Danh sách ảnh của bài nhiều ảnh: 01.jpg, 02.jpg... và ảnh nhỏ cùng tên trong thư mục nho/
  function anhAlbum(b) {
    const a = b.album;
    if (!a || !a.thuMuc || !(a.so > 1)) return [];
    return Array.from({ length: a.so }, (_, k) => {
      const ten = String(k + 1).padStart(2, "0") + ".jpg";
      return { lon: `${a.thuMuc}/${ten}`, nho: `${a.thuMuc}/nho/${ten}` };
    });
  }
  // "4/12/2026" → "4 tháng 12, 2026"
  function ngayDep(s) {
    const m = String(s || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return m ? `${+m[1]} tháng ${+m[2]}, ${m[3]}` : String(s || "");
  }
  // Bài đăng trong vòng 14 ngày thì gắn nhãn "Mới"
  function laMoi(b) {
    const m = String(b.ngay || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return !!m && (Date.now() - new Date(+m[3], m[2] - 1, +m[1])) / 864e5 <= 14;
  }

  // ---------- Một bài trong khung fanpage ----------
  // Ảnh nằm trọn trong khung (không cắt), chỗ trống quanh ảnh là chính ảnh đó làm mờ.
  // banSao = true: bản sao của bài đầu, đặt ở cuối cột để thanh trượt quay vòng liền mạch.
  function muc(b, dauTien, banSao) {
    const laVideo = b.loai === "video";
    const moi = dauTien && laMoi(b);
    const t = trichNgan(b, SO_CHU);
    const anTab = banSao ? ' tabindex="-1"' : "";
    const album = anhAlbum(b);
    // Bài nhiều ảnh: ghép 3 ảnh đầu (1 ảnh lớn bên trái, 2 ảnh nhỏ bên phải), ô cuối ghi số ảnh còn lại
    const khungAnh = album.length >= 3
      ? `<div class="hd-anh hd-ghep" role="img" aria-label="${esc(`${album.length} ảnh: ${b.moTaAnh || b.tieuDe}`)}">
          <img src="${esc(album[0].nho)}" alt="" decoding="async">
          <img src="${esc(album[1].nho)}" alt="" decoding="async">
          <span class="hd-ghep-cuoi"><img src="${esc(album[2].nho)}" alt="" decoding="async">${album.length > 3 ? `<b>+${album.length - 3}</b>` : ""}</span>
        </div>`
      : `<div class="hd-anh">
          <img class="hd-anh-nen" src="${esc(b.anhNho)}" alt="" aria-hidden="true" decoding="async">
          <img class="hd-anh-chinh" src="${esc(b.anhNho)}" srcset="${esc(b.anhNho)} 640w, ${esc(b.anh)} 1200w"
               sizes="(max-width: 860px) 82vw, 92px" alt="${esc(b.moTaAnh || b.tieuDe)}" decoding="async">
          ${laVideo ? `<span class="hd-phat">${ICON_PHAT}</span>` : ""}
          ${laVideo && b.thoiLuong ? `<span class="hd-thoi-luong">${esc(b.thoiLuong)}</span>` : ""}
        </div>`;
    return `
      <article class="hd-muc${moi ? " la-moi" : ""}${banSao ? " hd-ban-sao" : ""}"${banSao ? ' aria-hidden="true"' : ""}>
        ${khungAnh}
        <div class="hd-chu">
          <p class="hd-meta">${moi ? '<span class="hd-moi">Mới</span>' : ""}<span class="hd-nhan">${esc(nhan(b))}</span><time>${esc(ngayDep(b.ngay))}</time>${nutRieng(b, anTab)}</p>
          <h3 class="hd-ten"><a href="${esc(b.link)}" data-mo-hd="${esc(b.id)}"${anTab} lang="vi">${esc(b.tieuDe)}</a></h3>
          <p class="hd-trich"><span lang="vi">${esc(t.chu)}${t.cat ? "…" : ""}</span> <span class="hd-xem-them">Xem thêm</span></p>
        </div>
      </article>`;
  }

  const baiHien = ds.slice(0, SO_BAI);
  khungDs.innerHTML = baiHien.map((b, i) => muc(b, i === 0, false)).join("") +
    (baiHien.length > SO_HIEN ? baiHien.slice(0, SO_HIEN).map((b, i) => muc(b, i === 0, true)).join("") : "");

  // Dòng "Cập nhật ..." dưới tên fanpage
  document.querySelectorAll("[data-hd-cap-nhat]").forEach((el) => { el.textContent = "Cập nhật " + ngayDep(ds[0].ngay); });

  // ---------- Khung xem lớn ----------
  let hop = null, phanMedia = null, phanChu = null, nutDong = null;
  let viTri = 0, dangMo = false, daGhiLichSu = false, oTruoc = null;
  let dsAnh = [], soAnh = 0; // album của bài đang xem và ảnh đang hiện

  function taoKhung() {
    hop = document.createElement("div");
    hop.className = "hd-xem";
    hop.hidden = true;
    hop.setAttribute("role", "dialog");
    hop.setAttribute("aria-modal", "true");
    hop.setAttribute("aria-labelledby", "hd-xem-ten");
    hop.innerHTML = `
      <div class="hd-hop">
        <button class="hd-dong" type="button" aria-label="Đóng">×</button>
        <div class="hd-xem-media"></div>
        <div class="hd-xem-chu"></div>
      </div>`;
    document.body.appendChild(hop);
    phanMedia = hop.querySelector(".hd-xem-media");
    phanChu = hop.querySelector(".hd-xem-chu");
    nutDong = hop.querySelector(".hd-dong");

    nutDong.addEventListener("click", dongBai);
    hop.addEventListener("click", (e) => {
      const chuyen = e.target.closest("[data-chuyen]");
      if (chuyen) { hienBai(viTri + Number(chuyen.dataset.chuyen)); return; }
      const nutAnh = e.target.closest("[data-anh]");
      if (nutAnh) { hienAnh(soAnh + Number(nutAnh.dataset.anh)); return; }
      const anhNho = e.target.closest("[data-so-anh]");
      if (anhNho) { hienAnh(Number(anhNho.dataset.soAnh)); return; }
      if (e.target === hop) dongBai(); // bấm ra vùng tối bên ngoài
    });
  }

  function hienBai(i) {
    if (i < 0 || i >= ds.length) return;
    viTri = i;
    const b = ds[i];
    const laVideo = b.loai === "video" && b.video;
    dsAnh = laVideo ? [] : anhAlbum(b);
    const laAlbum = dsAnh.length > 1;

    // Video: ảnh bìa hiện ngay, khung video tải đè lên trên, tải xong mới hiện
    phanMedia.innerHTML = laAlbum
      ? `<div class="hd-album">
           <div class="hd-album-khung">
             <img class="hd-album-anh" src="${esc(dsAnh[0].lon)}" alt="">
             <button type="button" class="hd-album-nut lui" data-anh="-1" aria-label="Ảnh trước">‹</button>
             <button type="button" class="hd-album-nut toi" data-anh="1" aria-label="Ảnh sau">›</button>
             <span class="hd-album-so" aria-live="polite"></span>
           </div>
           <div class="hd-album-dai">${dsAnh.map((a, k) =>
             `<button type="button" data-so-anh="${k}" aria-label="Ảnh ${k + 1}"><img src="${esc(a.nho)}" alt="" loading="lazy" decoding="async"></button>`).join("")}
           </div>
         </div>`
      : laVideo
      ? `<div class="hd-video">
           <img src="${esc(b.anh)}" alt="${esc(b.moTaAnh || b.tieuDe)}">
           <span class="hd-cho" aria-hidden="true"></span>
           <iframe src="${esc(linkNhung(b.video))}" title="Video: ${esc(b.tieuDe)}"
                   allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
         </div>
         <a class="hd-du-phong" href="${esc(b.link)}" target="_blank" rel="noopener">Video không chạy? Xem trên Facebook ↗</a>`
      : `<img src="${esc(b.anh)}" alt="${esc(b.moTaAnh || b.tieuDe)}">`;
    const khungVideo = phanMedia.querySelector(".hd-video");
    if (khungVideo) khungVideo.querySelector("iframe").addEventListener("load", () => khungVideo.classList.add("da-tai"));
    phanMedia.classList.toggle("la-video", !!laVideo);
    phanMedia.classList.toggle("la-album", laAlbum);
    if (laAlbum) { soAnh = 0; hienAnh(0); ganVuot(phanMedia.querySelector(".hd-album-khung")); }

    const moiHon = ds[i - 1], cuHon = ds[i + 1];
    phanChu.innerHTML = `
      <p class="hd-meta"><span class="hd-nhan">${esc(nhan(b))}</span><time>${esc(ngayDep(b.ngay))}</time></p>
      <h2 id="hd-xem-ten" lang="vi">${esc(b.tieuDe)}</h2>
      <div class="hd-noi-dung" lang="vi">${doanVan(b).map((d) => `<p>${coLink(d)}</p>`).join("")}</div>
      <div class="hd-hang-nut">
        ${nutRieng(b)}
        <a class="nut nut-vien" href="${esc(b.link)}" target="_blank" rel="noopener">Mở bài trên Facebook ↗</a>
      </div>
      <nav class="hd-chuyen" aria-label="Chuyển bài">
        ${moiHon ? `<button type="button" data-chuyen="-1">‹ Bài mới hơn</button>` : "<span></span>"}
        ${cuHon ? `<button type="button" data-chuyen="1">Bài cũ hơn ›</button>` : "<span></span>"}
      </nav>`;
    phanChu.scrollTop = 0;
    hop.querySelector(".hd-hop").scrollTop = 0;
    if (dangMo) history.replaceState(history.state, "", "#" + b.id);
  }

  // Bài nhiều ảnh: hiện ảnh thứ k (quay vòng), tô ảnh nhỏ đang chọn, tải trước 2 ảnh bên cạnh cho lướt mượt
  function hienAnh(k) {
    const n = dsAnh.length;
    if (!n) return;
    soAnh = ((k % n) + n) % n;
    const b = ds[viTri];
    const img = phanMedia.querySelector(".hd-album-anh");
    img.src = dsAnh[soAnh].lon;
    img.alt = soAnh === 0 && b.moTaAnh ? b.moTaAnh : `${b.tieuDe}, ảnh ${soAnh + 1} trên ${n}`;
    img.classList.remove("hien"); void img.offsetWidth; img.classList.add("hien");
    phanMedia.querySelector(".hd-album-so").textContent = `${soAnh + 1}/${n}`;
    phanMedia.querySelectorAll("[data-so-anh]").forEach((nut, i) => {
      const dang = i === soAnh;
      nut.classList.toggle("dang-xem", dang);
      if (dang) nut.setAttribute("aria-current", "true"); else nut.removeAttribute("aria-current");
      if (dang) {
        const dai = nut.parentElement; // cuộn dải ảnh nhỏ cho ảnh đang xem nằm giữa
        dai.scrollTo({ left: nut.offsetLeft - (dai.clientWidth - nut.offsetWidth) / 2, behavior: "smooth" });
      }
    });
    [soAnh + 1, soAnh - 1].forEach((j) => { new Image().src = dsAnh[(j + n) % n].lon; });
  }

  // Vuốt ngang trên ảnh (điện thoại) để sang ảnh khác; vuốt dọc thì vẫn cuộn trang như thường
  function ganVuot(el) {
    if (!el) return;
    let x0 = 0, y0 = 0;
    el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) hienAnh(soAnh + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  // ghiLichSu = true: thêm #hd-.. vào đường dẫn, để nút Quay lại của điện thoại đóng khung
  function moBai(id, ghiLichSu) {
    const i = ds.findIndex((b) => b.id === id);
    if (i < 0) return false;
    if (!hop) taoKhung();
    if (!dangMo) oTruoc = document.activeElement;
    hienBai(i);
    hop.hidden = false;
    document.documentElement.classList.add("dang-xem-hd");
    dangMo = true;
    chayLai(); // đang xem bài thì thanh trượt dừng
    if (ghiLichSu) {
      history.pushState({ hd: id }, "", "#" + id);
      daGhiLichSu = true;
    }
    nutDong.focus({ preventScroll: true });
    return true;
  }

  function anKhung() {
    phanMedia.innerHTML = ""; // dừng video
    dsAnh = [];
    hop.hidden = true;
    dangMo = false;
    document.documentElement.classList.remove("dang-xem-hd");
    if (oTruoc && oTruoc.focus) oTruoc.focus({ preventScroll: true });
    chayLai();
  }

  function dongBai() {
    if (!dangMo) return;
    if (daGhiLichSu) { history.back(); return; } // sự kiện popstate bên dưới sẽ đóng khung
    anKhung();
    history.replaceState(null, "", location.pathname + location.search);
  }

  window.addEventListener("popstate", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (ds.some((b) => b.id === id)) moBai(id, false);
    else if (dangMo) { daGhiLichSu = false; anKhung(); }
  });

  document.addEventListener("keydown", (e) => {
    if (!dangMo) return;
    if (e.key === "Escape") dongBai();
    // Bài nhiều ảnh: phím ← → đổi ảnh; bài thường: đổi bài
    else if (e.key === "ArrowLeft") dsAnh.length > 1 ? hienAnh(soAnh - 1) : hienBai(viTri - 1);
    else if (e.key === "ArrowRight") dsAnh.length > 1 ? hienAnh(soAnh + 1) : hienBai(viTri + 1);
  });

  // Bấm vào thẻ → mở khung xem ngay tại trang chủ (giữ Ctrl/Cmd thì mở bài Facebook ở tab mới)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-mo-hd]");
    if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (moBai(a.dataset.moHd, true)) e.preventDefault();
  });

  // ---------- Thanh trượt tự chạy ----------
  const bang = khungDs.closest(".hd-bang");
  const tienDo = bang && bang.querySelector(".hd-tien-do");       // vạch đỏ chạy hết 3 giây thì sang bài
  const khungCham = bang && bang.querySelector("[data-hd-cham]"); // chấm báo đang ở bài nào
  const thatSu = [...khungDs.querySelectorAll(".hd-muc:not(.hd-ban-sao)")];
  const N = thatSu.length;
  const laDienThoai = () => matchMedia("(max-width: 860px)").matches;
  const giamChuyenDong = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let viTriTruot = 0;   // bài đang ở trên cùng (máy tính) hoặc bên trái (điện thoại)
  let henGio = null, dangRe = false, dangThay = true, cheDo = laDienThoai();

  if (khungCham) khungCham.innerHTML = thatSu.map((_, i) => `<button type="button" aria-label="Xem bài ${i + 1}"></button>`).join("");
  const cham = khungCham ? [...khungCham.children] : [];
  const toCham = (i) => cham.forEach((c, k) => c.classList.toggle("dang-o", k === i));

  // Máy tính: dịch cả cột bài lên. Bước = chiều cao 1 bài + khoảng hở giữa 2 bài
  const buocDoc = () => (N > 1 ? thatSu[1].offsetTop - thatSu[0].offsetTop : 0);
  function datDoc(i, hieuUng) {
    khungDs.style.transition = hieuUng ? "" : "none";
    khungDs.style.transform = `translateY(${-i * buocDoc()}px)`;
    if (!hieuUng) { void khungDs.offsetHeight; khungDs.style.transition = ""; }
  }
  // Trượt tới bản sao của bài đầu thì nhảy ngầm về bài đầu thật, mắt không thấy chỗ nối
  khungDs.addEventListener("transitionend", (e) => {
    if (e.target === khungDs && viTriTruot >= N) { viTriTruot -= N; datDoc(viTriTruot, false); }
  });

  // Điện thoại: cuộn ngang tới thẻ thứ i
  const buocNgang = () => (N > 1 ? thatSu[1].offsetLeft - thatSu[0].offsetLeft : 1);
  khungDs.addEventListener("scroll", () => {
    if (!laDienThoai()) return;
    viTriTruot = Math.min(N - 1, Math.round(khungDs.scrollLeft / buocNgang()));
    toCham(viTriTruot);
  }, { passive: true });

  function sangBai(i) {
    if (N < 2) return;
    if (laDienThoai()) {
      viTriTruot = (i + N) % N;
      khungDs.scrollTo({ left: viTriTruot * buocNgang(), behavior: giamChuyenDong ? "auto" : "smooth" });
    } else {
      if (viTriTruot >= N) { viTriTruot -= N; datDoc(viTriTruot, false); i -= N; } // đang ở bản sao
      if (i < 0) { datDoc(N, false); i = N - 1; } // lùi từ bài đầu: đứng ở bản sao rồi lùi về bài cuối
      viTriTruot = i;
      datDoc(i, true);
    }
    toCham(((i % N) + N) % N);
  }
  function toi() {
    const cuoiHang = khungDs.scrollLeft + khungDs.clientWidth >= khungDs.scrollWidth - 4;
    sangBai(laDienThoai() && cuoiHang ? 0 : viTriTruot + 1);
  }

  // Được tự chạy khi: không rê chuột/chạm, không mở bài, khung đang nằm trong màn hình, tab đang mở,
  // và không đang đọc booklet (thanh trượt chạy ngầm phía sau làm lật trang trên điện thoại bị khựng)
  const dangDocSach = () => document.documentElement.classList.contains("dang-doc-sach");
  const duocChay = () => !giamChuyenDong && !dangRe && !dangMo && dangThay && !document.hidden
    && !dangDocSach() && N > (laDienThoai() ? 1 : SO_HIEN);
  function chayLai() { // hẹn 3 giây nữa sang bài kế; gọi lại mỗi khi có gì thay đổi
    clearTimeout(henGio);
    const chay = duocChay();
    if (bang) bang.classList.toggle("dung", !chay);
    if (chay && tienDo) { tienDo.classList.remove("chay"); void tienDo.offsetWidth; tienDo.classList.add("chay"); }
    if (chay) henGio = setTimeout(() => { toi(); chayLai(); }, GIAY);
  }

  if (bang) {
    // Máy tính: rê chuột vào khung thì dừng (bỏ qua chạm trên điện thoại)
    bang.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { dangRe = true; chayLai(); } });
    bang.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { dangRe = false; chayLai(); } });
    // Dùng phím Tab đi vào khung cũng dừng
    bang.addEventListener("focusin", () => { dangRe = true; chayLai(); });
    bang.addEventListener("focusout", (e) => { if (!bang.contains(e.relatedTarget)) { dangRe = false; chayLai(); } });
    // Điện thoại: chạm vào thẻ thì dừng, buông tay 5 giây sau mới chạy tiếp
    let henChayTiep = null;
    khungDs.addEventListener("touchstart", () => { clearTimeout(henChayTiep); dangRe = true; chayLai(); }, { passive: true });
    khungDs.addEventListener("touchend", () => {
      henChayTiep = setTimeout(() => { dangRe = false; chayLai(); }, 5000);
    }, { passive: true });

    bang.querySelector("[data-hd-lui]")?.addEventListener("click", () => { sangBai(viTriTruot - 1); chayLai(); });
    bang.querySelector("[data-hd-toi]")?.addEventListener("click", () => { toi(); chayLai(); });
    cham.forEach((c, k) => c.addEventListener("click", () => { sangBai(k); chayLai(); }));

    // Khung ra khỏi màn hình thì thôi chạy cho máy đỡ tốn sức
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((muc) => { dangThay = muc[0].isIntersecting; chayLai(); }, { threshold: 0.3 }).observe(bang);
    }
  }
  document.addEventListener("visibilitychange", chayLai);
  window.addEventListener("mo-sach", chayLai);   // js/flipbook.js báo mở / đóng booklet
  window.addEventListener("dong-sach", chayLai);
  // Xoay ngang/dọc điện thoại hoặc kéo cửa sổ qua lại giữa 2 kiểu: đưa thanh trượt về bài đầu
  window.addEventListener("resize", () => {
    if (laDienThoai() === cheDo) { if (!cheDo) datDoc(viTriTruot, false); return; }
    cheDo = laDienThoai();
    viTriTruot = 0;
    khungDs.style.transform = "";
    khungDs.scrollLeft = 0;
    toCham(0);
    chayLai();
  });
  toCham(0);
  chayLai();

  // Mở thẳng từ đường dẫn có #hd-..
  const idDau = decodeURIComponent(location.hash.slice(1));
  if (idDau) moBai(idDau, false);
})();
