/* Nhật ký trải nghiệm: vẽ các cuốn sổ từ data/nhat-ky.js
   - Trang chủ:    <div data-nhat-ky="gon" data-gioi-han="2">  → vài bài mới nhất
   - nhat-ky.html: <div data-nhat-ky="day-du">                → mọi bài
   Bấm vào một cuốn sổ → sổ mở to, chỉ hiện đúng bài đó.
   Đường dẫn mở thẳng một bài: nhat-ky.html#nk-01
*/
(function () {
  const dsBai = window.NHAT_KY || [];
  const linkForm = window.NHAT_KY_FORM || "#";

  // Mọi nút "Gửi nhật ký" dùng chung một đường dẫn form, mở ở tab mới
  document.querySelectorAll("[data-form-nhat-ky]").forEach((a) => {
    a.href = linkForm;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Đổi ký tự đặc biệt để chữ người gửi không bị hiểu nhầm thành mã HTML
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  const iconGhim = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';

  // "2/9/2026" → "ngày 2 tháng 9 năm 2026". Ghi kiểu khác thì giữ nguyên.
  function ngayVietTay(ngay) {
    const m = String(ngay || "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return m ? `ngày ${+m[1]} tháng ${+m[2]} năm ${m[3]}` : String(ngay || "");
  }

  // "Lê Đức Quân - Nguyễn Minh Anh" → ["Lê Đức Quân", "Nguyễn Minh Anh"]
  const tachTen = (s) => String(s || "").split(/\s+-\s+/).map((t) => t.trim()).filter(Boolean);

  // Ảnh ghi gọn "đường-dẫn.jpg" hoặc đầy đủ { src, moTa } đều được
  const dsAnh = (b) => (b.anh || []).map((a, i) => {
    const moTaMacDinh = `Ảnh ${i + 1} tại ${b.diaDanh}`;
    return typeof a === "string" ? { src: a, moTa: moTaMacDinh } : { src: a.src, moTa: a.moTa || moTaMacDinh };
  });

  const doanVan = (b) => String(b.noiDung || "").split(/\n+/).map((d) => d.trim()).filter(Boolean);

  // Con dấu tròn bằng logo Mình Kể Nớ Nghe, đóng ở góc mỗi trang nhật ký
  const conDau = () =>
    '<span class="con-dau" aria-hidden="true"><img src="assets/images/logo.jpg" alt=""></span>';

  // ---------- Cuốn sổ nhỏ (xem trước) ----------
  function soNho(b) {
    const anh = dsAnh(b).slice(0, 2);
    const anhDan = anh.length
      ? `<span class="anh-dan">${anh.map((a) =>
          `<span class="polaroid"><img src="${esc(a.src)}" alt="${esc(a.moTa)}" loading="lazy"></span>`).join("")}</span>`
      : "";
    const ten = tachTen(b.nguoiViet);
    return `
      <a class="so-nho" href="nhat-ky.html#${esc(b.id)}" data-mo-nk="${esc(b.id)}"
         aria-label="Mở nhật ký tại ${esc(b.diaDanh)} của ${esc(ten.join(", "))}">
        <div class="trang-giay">
          <p class="ngay-viet">Huế, ${esc(ngayVietTay(b.ngay))}</p>
          <h3 class="ten-noi">${iconGhim}${esc(b.diaDanh)}</h3>
          <div class="doan-trich" lang="vi">${anhDan}${doanVan(b).map((d) => `<p>${esc(d)}</p>`).join("")}</div>
          <p class="doc-tiep">Mở sổ đọc tiếp →</p>
          <p class="ky-ten">${ten.map(esc).join(" &amp; ")}</p>
          ${conDau(b)}
        </div>
      </a>`;
  }

  // Bản đồ số (js/ban-do.js) dùng chung cuốn sổ nhỏ này làm "bức thư" trong thẻ cờ tím
  window.SoNhoNhatKy = soNho;

  // Trang trống mời gửi bài, đặt cuối danh sách
  const soTrong = `
    <a class="so-nho so-trong" href="${esc(linkForm)}" target="_blank" rel="noopener">
      <div class="trang-giay">
        <span class="dau-cong" aria-hidden="true">+</span>
        <h3>Trang này đang chờ bài của bạn</h3>
        <p>Chụp vài tấm ảnh, viết khoảng 150 chữ rồi gửi cho nhóm qua form.</p>
        <span class="doc-tiep">Gửi nhật ký →</span>
      </div>
    </a>`;

  document.querySelectorAll("[data-nhat-ky]").forEach((khung) => {
    const gon = khung.dataset.nhatKy === "gon";
    const gioiHan = Number(khung.dataset.gioiHan) || dsBai.length;
    const bai = dsBai.slice(0, gioiHan);
    let html = bai.map(soNho).join("");
    if (!gon || bai.length < gioiHan) html += soTrong; // trang chủ: chỉ thêm trang trống khi còn chỗ
    khung.innerHTML = html;
  });

  // ---------- Sổ mở to: chỉ hiện một bài ----------
  function soMo(b) {
    const anh = dsAnh(b);
    const trangAnh = anh.length
      ? `<section class="trang-so trang-dan-anh" aria-label="Ảnh chuyến đi">
          <div class="chong-anh">${anh.map((a) =>
            `<button class="polaroid" type="button" data-anh-to="${esc(a.src)}" aria-label="Xem ảnh lớn: ${esc(a.moTa)}"><img src="${esc(a.src)}" alt="${esc(a.moTa)}"></button>`).join("")}
          </div>
        </section>`
      : "";
    return `
      <article class="so-mo${anh.length ? "" : " khong-anh"}">
        <span class="ruy-bang" aria-hidden="true"></span>
        <section class="trang-so trang-chu-viet">
          <p class="ngay-viet">Huế, ${esc(ngayVietTay(b.ngay))}</p>
          <h2 class="ten-noi" id="xem-nk-tieu-de">${iconGhim}${esc(b.diaDanh)}</h2>
          <div class="noi-dung-so" lang="vi">${doanVan(b).map((d) => `<p>${esc(d)}</p>`).join("")}</div>
          <p class="ky-ten">${tachTen(b.nguoiViet).map(esc).join("<br>")}</p>
          ${conDau(b)}
        </section>
        ${trangAnh}
      </article>`;
  }

  let khungXem = null, noiDungXem = null, lopAnhTo = null, nutDong = null;
  let dangMo = false, daGhiLichSu = false, oTruoc = null;

  function taoKhungXem() {
    khungXem = document.createElement("div");
    khungXem.className = "xem-nk";
    khungXem.hidden = true;
    khungXem.setAttribute("role", "dialog");
    khungXem.setAttribute("aria-modal", "true");
    khungXem.setAttribute("aria-labelledby", "xem-nk-tieu-de");
    khungXem.innerHTML = `
      <button class="dong-xem" type="button" aria-label="Đóng nhật ký">×</button>
      <div class="noi-dung-xem"></div>
      <div class="xem-anh-to" hidden><img alt=""></div>`;
    document.body.appendChild(khungXem);
    noiDungXem = khungXem.querySelector(".noi-dung-xem");
    lopAnhTo = khungXem.querySelector(".xem-anh-to");
    nutDong = khungXem.querySelector(".dong-xem");

    nutDong.addEventListener("click", dongBai);
    khungXem.addEventListener("click", (e) => {
      // Bấm vào một tấm ảnh → xem ảnh lớn
      const anh = e.target.closest("[data-anh-to]");
      if (anh) {
        const img = lopAnhTo.querySelector("img");
        img.src = anh.dataset.anhTo;
        img.alt = anh.querySelector("img").alt;
        lopAnhTo.hidden = false;
        return;
      }
      // Bấm ra vùng tối bên ngoài cuốn sổ → đóng
      if (e.target === khungXem || e.target === noiDungXem) dongBai();
    });
    lopAnhTo.addEventListener("click", (e) => { e.stopPropagation(); lopAnhTo.hidden = true; });
  }

  // ghiLichSu = true: thêm #nk-.. vào đường dẫn, để nút Quay lại của điện thoại đóng sổ
  function moBai(id, ghiLichSu) {
    const b = dsBai.find((x) => x.id === id);
    if (!b) return false;
    if (!khungXem) taoKhungXem();
    noiDungXem.innerHTML = soMo(b);
    lopAnhTo.hidden = true;
    if (!dangMo) oTruoc = document.activeElement;
    khungXem.hidden = false;
    khungXem.scrollTop = 0;
    document.documentElement.classList.add("dang-xem-nk");
    dangMo = true;
    if (ghiLichSu) {
      history.pushState({ nk: id }, "", "#" + id);
      daGhiLichSu = true;
    }
    nutDong.focus({ preventScroll: true });
    return true;
  }

  function anKhung() {
    khungXem.hidden = true;
    dangMo = false;
    document.documentElement.classList.remove("dang-xem-nk");
    if (oTruoc && oTruoc.focus) oTruoc.focus({ preventScroll: true });
  }

  function dongBai() {
    if (!dangMo) return;
    if (daGhiLichSu) { history.back(); return; } // sự kiện popstate bên dưới sẽ đóng sổ
    anKhung();
    history.replaceState(null, "", location.pathname + location.search); // bỏ #nk-.. khỏi đường dẫn
  }

  window.addEventListener("popstate", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (dsBai.some((b) => b.id === id)) moBai(id, false);
    else if (dangMo) { daGhiLichSu = false; anKhung(); }
  });

  document.addEventListener("keydown", (e) => {
    if (!dangMo || e.key !== "Escape") return;
    if (!lopAnhTo.hidden) lopAnhTo.hidden = true;
    else dongBai();
  });

  // Bấm vào cuốn sổ nhỏ → mở to ngay tại trang đang xem
  document.addEventListener("click", (e) => {
    const so = e.target.closest("[data-mo-nk]");
    if (!so || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (moBai(so.dataset.moNk, true)) e.preventDefault();
  });

  // Mở thẳng từ đường dẫn có #nk-.. (từ trang chủ, bản đồ, hay link chia sẻ)
  const idDau = decodeURIComponent(location.hash.slice(1));
  if (idDau) moBai(idDau, false);
})();
