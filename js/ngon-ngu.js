/* Nút VI | EN: đổi ngôn ngữ cho cả web.
   Nằm trong thẻ <head> của mọi trang, chạy trước khi trang hiện ra.

   Cách hoạt động:
   - Chữ trong HTML và JS đều viết tiếng Việt như thường. Chọn tiếng Anh thì file này tải bản dịch
     data/ngon-ngu/en.js, thấy dòng chữ nào có trong bản dịch thì thay, không có thì giữ tiếng Việt.
   - Theo dõi cả chữ do JS vẽ ra sau (thẻ bản đồ, khung đọc sách...) nên không phải sửa từng chỗ.
   - Phần nào có lang="vi" thì không dịch (nhật ký, bài fanpage, câu hỏi bài tập). Tin trong khung chat cũng bỏ qua (có sẵn 2 tiếng).
   - Lựa chọn được nhớ trong trình duyệt, lần sau vào vẫn đúng ngôn ngữ đó.

   Thêm một ngôn ngữ mới (ví dụ tiếng Hàn):
   1. Chép data/ngon-ngu/en.js thành ko.js rồi dịch phần bên phải dấu hai chấm.
   2. Thêm "ko" vào DS_NGON_NGU bên dưới.
   3. Thêm nút <button type="button" data-doi-nn="ko">KO</button> cạnh nút EN ở các trang. */
(function () {
  const DS_NGON_NGU = ["vi", "en"];
  const KHOA = "mknn-ngon-ngu";
  let ma = "vi";
  try { ma = localStorage.getItem(KHOA) || "vi"; } catch (e) { /* trình duyệt chặn bộ nhớ: dùng tiếng Việt */ }
  if (!DS_NGON_NGU.includes(ma)) ma = "vi";

  window.NGON_NGU = ma;
  window.dich = (s) => s; // dùng trong JS cho chỗ không phải chữ trên trang, ví dụ hộp hỏi confirm()

  // Bấm nút VI hoặc EN: nhớ lựa chọn rồi tải lại trang đang xem
  document.addEventListener("click", (e) => {
    const nut = e.target.closest("[data-doi-nn]");
    if (!nut || nut.dataset.doiNn === ma) return;
    try { localStorage.setItem(KHOA, nut.dataset.doiNn); } catch (loi) { /* không nhớ được thì thôi */ }
    location.reload();
  });

  document.documentElement.lang = ma;
  // Báo cho trình đọc màn hình biết nút nào đang chọn
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-doi-nn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.doiNn === ma)));
  });
  if (ma === "vi") return;

  let TU_DIEN = {}, MAU = [];
  const THUOC_TINH = ["aria-label", "title", "alt", "placeholder"];

  // Tra một dòng chữ: khớp nguyên dòng → khớp mẫu (có số, tên...) → tách theo dấu "·" rồi tra từng phần
  function tra(goc) {
    if (Object.prototype.hasOwnProperty.call(TU_DIEN, goc)) return TU_DIEN[goc];
    for (const [mau, thay] of MAU) if (mau.test(goc)) return goc.replace(mau, thay);
    if (goc.includes(" · ")) {
      const phan = goc.split(" · "), moi = phan.map((p) => tra(p) ?? p);
      if (moi.some((p, i) => p !== phan[i])) return moi.join(" · ");
    }
    return undefined;
  }
  window.dich = (s) => {
    const [, dau, giua, cuoi] = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!giua) return s;
    const kq = tra(giua.replace(/\s+/g, " "));
    return kq === undefined ? s : dau + kq + cuoi;
  };

  const boQua = (el) => !el || el.closest('script, style, [lang="vi"], .tc-tin');
  function dichChu(nut) {
    if (boQua(nut.parentElement)) return;
    const moi = dich(nut.data);
    if (moi !== nut.data) nut.data = moi;
  }
  function dichThuocTinh(el, ten) {
    if (!el.hasAttribute(ten) || boQua(el)) return;
    const cu = el.getAttribute(ten), moi = dich(cu);
    if (moi !== cu) el.setAttribute(ten, moi);
  }
  function dichKhoi(goc) {
    if (goc.nodeType === 3) { dichChu(goc); return; }
    if (goc.nodeType !== 1) return;
    const di = document.createTreeWalker(goc, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = goc; n; n = di.nextNode()) {
      if (n.nodeType === 3) dichChu(n);
      else THUOC_TINH.forEach((t) => dichThuocTinh(n, t));
    }
  }

  // File bản dịch tải xong sẽ gọi hàm này
  window.batDauDich = function (tuDien, mau) {
    TU_DIEN = tuDien;
    MAU = mau;
    dichKhoi(document.documentElement);
    new MutationObserver((ds) => ds.forEach((d) => {
      if (d.type === "childList") d.addedNodes.forEach(dichKhoi);
      else if (d.type === "characterData") dichChu(d.target);
      else dichThuocTinh(d.target, d.attributeName);
    })).observe(document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: THUOC_TINH });
  };

  // Tải bản dịch ngay tại đây để chữ tiếng Anh hiện luôn từ đầu, không nháy qua tiếng Việt
  const phienBan = (document.currentScript.src.split("?")[1] || "");
  document.write(`<script src="data/ngon-ngu/${ma}.js?${phienBan}"><\/script>`);
})();
