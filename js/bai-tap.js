/* Trang Bài tập: chọn đề → làm bài → nộp bài → xem kết quả → lưu bài (ghi tên hoặc biệt danh)
   - Bài lưu nằm trong bộ nhớ trình duyệt của máy đang dùng (localStorage), không gửi đi đâu,
     không cần đăng nhập. Đổi máy, xóa dữ liệu trình duyệt hoặc dùng tab ẩn danh thì không còn.
   - Màn chọn đề có mục "Bài đã lưu": xem lại (mở đề, điền sẵn lựa chọn, chấm lại) hoặc xóa.
   - Câu hỏi ở data/bai-tap.js (window.BAI_TAP), tên cuốn sách lấy từ js/books.js.
   - Mở thẳng một đề: bai-tap.html#vhls-1 (cũng dùng để quay lại danh sách bằng nút Back).
*/
(function () {
  const DS_DE = window.BAI_TAP || [];
  const BOOKS = window.BOOKS || {};
  const CHU_CAI = ["A", "B", "C", "D"];
  const Y = ["a", "b", "c", "d"];

  const $ = (s) => document.querySelector(s);
  const manChon = $("#bt-chon-de");
  const manLam = $("#bt-lam");
  const form = $("[data-bt-form]");
  const hopKetQua = $("[data-bt-ket-qua]");
  const thanhNop = $("[data-bt-thanh]");
  const oDem = $("[data-bt-dem]");
  let de = null;        // đề đang làm
  let daNop = false;
  let ketQua = null;    // kết quả vừa chấm, để lưu
  let choXem = null;    // bài đã lưu đang chờ mở lại

  /* ---------- Lưu bài trên máy này ---------- */
  const KHOA_LUU = "mknn-bai-da-luu", KHOA_TEN = "mknn-biet-danh", TOI_DA = 60;
  const docLuu = () => { try { return JSON.parse(localStorage.getItem(KHOA_LUU)) || []; } catch (e) { return []; } };
  const ghiLuu = (ds) => { try { localStorage.setItem(KHOA_LUU, JSON.stringify(ds.slice(0, TOI_DA))); return true; } catch (e) { return false; } };
  const tenCu = () => { try { return localStorage.getItem(KHOA_TEN) || ""; } catch (e) { return ""; } };
  const hai = (n) => String(n).padStart(2, "0");
  const ngayGio = (t) => { const d = new Date(t); return `${hai(d.getDate())}/${hai(d.getMonth() + 1)}/${d.getFullYear()} ${hai(d.getHours())}:${hai(d.getMinutes())}`; };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const tenSach = (id) => BOOKS[id] ? `${BOOKS[id].cuon}: ${BOOKS[id].ten}` : "";

  /* ---------- Màn 1: danh sách đề, gom theo cuốn ---------- */
  function veDanhSach() {
    const nhom = {};
    DS_DE.forEach((d) => { (nhom[d.sach] = nhom[d.sach] || []).push(d); });
    $("[data-bt-ds]").innerHTML = Object.keys(nhom).map((id) => {
      const s = BOOKS[id] || {};
      const the = nhom[id].map((d) => `
        <a class="bt-de" href="#${esc(d.id)}">
          <b>Đề ${d.so}</b>
          <i>Làm bài →</i>
        </a>`).join("");
      return `
        <article class="bt-nhom">
          <img class="bt-bia" src="assets/booklet/${esc(id)}/bia.jpg?v=2" alt="Bìa ${esc(tenSach(id))}" width="450" height="639" loading="lazy">
          <div class="bt-nhom-chu">
            <span class="bt-nhan">${esc(s.cuon || "")}</span>
            <h2>${esc(s.ten || id)}</h2>
            <div class="bt-ds-de">${the}</div>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Màn 2: vẽ đề ---------- */
  function veDe() {
    let h = `<h2 class="bt-phan">Phần I. Trắc nghiệm <small>${de.tracNghiem.length} câu</small></h2>`;
    de.tracNghiem.forEach((c, i) => {
      h += `<fieldset class="bt-cau" data-tn="${i}">
        <legend><span class="bt-so">Câu ${i + 1}.</span> <span lang="vi">${esc(c.hoi)}</span></legend>
        <div class="bt-ds-pa">
          ${c.chon.map((p, k) => `
            <label class="bt-pa" data-pa="${k}">
              <input type="radio" name="tn-${i}" value="${k}">
              <b>${CHU_CAI[k]}</b><span lang="vi">${esc(p)}</span>
            </label>`).join("")}
        </div>
        <p class="bt-xem-lai">Xem lại booklet trang ${c.trang}</p>
      </fieldset>`;
    });

    h += `<h2 class="bt-phan">Phần II. Đúng sai <small>${de.dungSai.length} câu, mỗi câu 4 ý</small></h2>`;
    de.dungSai.forEach((c, i) => {
      h += `<fieldset class="bt-cau bt-cau-ds" data-ds="${i}">
        <legend><span class="bt-so">Câu ${i + 1}.</span> Chọn Đúng hoặc Sai cho mỗi ý.</legend>
        <p class="bt-dan" lang="vi">${esc(c.dan)}</p>
        ${c.y.map((y, k) => `
          <div class="bt-y" data-y="${k}">
            <p class="bt-y-chu"><b>${Y[k]})</b> <span lang="vi">${esc(y.noi)}</span></p>
            <div class="bt-y-chon">
              <label class="bt-ds-nut" data-gt="1"><input type="radio" name="ds-${i}-${k}" value="1"><span>Đúng</span></label>
              <label class="bt-ds-nut" data-gt="0"><input type="radio" name="ds-${i}-${k}" value="0"><span>Sai</span></label>
            </div>
          </div>`).join("")}
        <p class="bt-xem-lai">Xem lại booklet trang ${c.trang}</p>
      </fieldset>`;
    });
    form.innerHTML = h;
  }

  /* Đếm số câu đã làm, hiện ở thanh nộp bài */
  function dem() {
    const tn = de.tracNghiem.filter((c, i) => form.querySelector(`[name="tn-${i}"]:checked`)).length;
    let ds = 0, tongY = 0;
    de.dungSai.forEach((c, i) => c.y.forEach((y, k) => {
      tongY++;
      if (form.querySelector(`[name="ds-${i}-${k}"]:checked`)) ds++;
    }));
    return { tn, ds, tongY, conThieu: (de.tracNghiem.length - tn) + (tongY - ds) };
  }
  function capNhatDem() {
    const d = dem();
    oDem.textContent = `Trắc nghiệm ${d.tn}/${de.tracNghiem.length} · Đúng sai ${d.ds}/${d.tongY} ý`;
  }

  /* ---------- Nộp bài, chấm điểm ---------- */
  // daLuu: đang mở lại một bài đã lưu thì không hỏi, không hiện ô lưu nữa
  function nopBai(daLuu) {
    if (daNop) return;
    const d = dem();
    if (!daLuu && d.conThieu && !confirm(dich(`Bạn còn ${d.conThieu} chỗ chưa làm. Vẫn nộp bài?`))) return;
    daNop = true;
    // Ghi lại các lựa chọn trước khi khóa form, để lưu bài
    const chon = {
      tn: de.tracNghiem.map((c, i) => { const x = form.querySelector(`[name="tn-${i}"]:checked`); return x ? +x.value : -1; }),
      ds: de.dungSai.map((c, i) => c.y.map((y, k) => { const x = form.querySelector(`[name="ds-${i}-${k}"]:checked`); return x ? x.value : ""; }))
    };

    let dungTN = 0;
    de.tracNghiem.forEach((c, i) => {
      const o = form.querySelector(`[data-tn="${i}"]`);
      const chon = form.querySelector(`[name="tn-${i}"]:checked`);
      const giaTri = chon ? +chon.value : -1;
      o.querySelector(`[data-pa="${c.dung}"]`).classList.add("la-dung");
      if (giaTri === c.dung) { dungTN++; o.classList.add("dung"); }
      else {
        o.classList.add(chon ? "sai" : "bo-trong");
        if (chon) o.querySelector(`[data-pa="${giaTri}"]`).classList.add("la-sai");
      }
    });

    const dungDS = de.dungSai.map((c, i) => {
      const o = form.querySelector(`[data-ds="${i}"]`);
      let dung = 0;
      c.y.forEach((y, k) => {
        const hang = o.querySelector(`[data-y="${k}"]`);
        const chon = form.querySelector(`[name="ds-${i}-${k}"]:checked`);
        const dapAn = y.dung ? "1" : "0";
        hang.querySelector(`[data-gt="${dapAn}"]`).classList.add("la-dung");
        if (chon && chon.value === dapAn) { dung++; hang.classList.add("dung"); }
        else {
          hang.classList.add(chon ? "sai" : "bo-trong");
          if (chon) hang.querySelector(`[data-gt="${chon.value}"]`).classList.add("la-sai");
        }
      });
      o.classList.add(dung === c.y.length ? "dung" : "sai");
      return { dung, tong: c.y.length };
    });

    form.querySelectorAll("input").forEach((i) => { i.disabled = true; });
    form.classList.add("da-nop");
    thanhNop.hidden = true;

    ketQua = { de: de.id, tn: dungTN, tongTN: de.tracNghiem.length, ds: dungDS.map((r) => r.dung), tongDS: dungDS.map((r) => r.tong), chon };
    const oLuu = daLuu
      ? `<p class="bt-da-luu">Bài đã lưu của <b lang="vi">${esc(daLuu.ten)}</b>, ${esc(ngayGio(daLuu.luc))}</p>`
      : `<form class="bt-luu-form" data-bt-luu-form>
          <label for="bt-ten">Lưu kết quả trên máy này</label>
          <div class="bt-luu-hang">
            <input id="bt-ten" type="text" maxlength="30" autocomplete="nickname" placeholder="Tên hoặc biệt danh" value="${esc(tenCu())}">
            <button type="submit" class="nut nut-chinh">Lưu bài</button>
          </div>
          <p class="bt-luu-ghi">Không cần đăng nhập. Kết quả chỉ nằm trên máy này, không gửi đi đâu.</p>
        </form>`;
    hopKetQua.innerHTML = `
      <h2>Kết quả</h2>
      <div class="bt-kq-luoi">
        <div class="bt-kq-o bt-kq-chinh"><b>${dungTN}/${de.tracNghiem.length}</b><span>câu trắc nghiệm đúng</span></div>
        ${dungDS.map((r, i) => `<div class="bt-kq-o"><b>${r.dung}/${r.tong}</b><span>ý đúng ở câu đúng sai ${i + 1}</span></div>`).join("")}
      </div>
      <p class="bt-kq-ghi">Đáp án đúng tô xanh, câu chọn sai tô đỏ.</p>
      ${oLuu}
      <div class="bt-kq-nut">
        <button type="button" class="nut nut-chinh" data-bt-lai>Làm lại</button>
        <a class="nut nut-vien" href="#">Chọn đề khác</a>
      </div>`;
    hopKetQua.hidden = false;
    hopKetQua.querySelector("[data-bt-lai]").addEventListener("click", lamLai);
    const fLuu = hopKetQua.querySelector("[data-bt-luu-form]");
    if (fLuu) fLuu.addEventListener("submit", luuBai);
    hopKetQua.scrollIntoView({ behavior: daLuu ? "auto" : "smooth", block: "start" });
  }

  function luuBai(e) {
    e.preventDefault();
    const f = e.currentTarget, o = f.querySelector("input");
    const ten = o.value.replace(/\s+/g, " ").trim();
    if (!ten) { o.focus(); o.classList.add("bt-loi"); o.placeholder = dich("Ghi tên hoặc biệt danh trước đã"); return; }
    const ds = docLuu();
    ds.unshift({ ...ketQua, ten, luc: Date.now() });
    const ok = ghiLuu(ds);
    try { localStorage.setItem(KHOA_TEN, ten); } catch (loi) { /* không nhớ tên được thì thôi */ }
    f.outerHTML = ok
      ? `<p class="bt-da-luu">✓ Đã lưu cho <b lang="vi">${esc(ten)}</b>. Xem lại ở mục “Bài đã lưu” trên trang Bài tập.</p>`
      : `<p class="bt-da-luu loi">Máy này không cho lưu (có thể đang dùng tab ẩn danh).</p>`;
  }

  /* Mục "Bài đã lưu" ở màn chọn đề */
  let moHet = false; // đang hiện hết danh sách hay chỉ 4 bài mới nhất
  function veBaiDaLuu() {
    const hop = $("[data-bt-luu]");
    const tatCa = docLuu().filter((b) => DS_DE.some((d) => d.id === b.de));
    const ds = moHet ? tatCa : tatCa.slice(0, 4);
    hop.hidden = !ds.length;
    if (!ds.length) { hop.innerHTML = ""; return; }
    hop.innerHTML = `<div class="khung">
        <h2>Bài đã lưu</h2>
        <p class="bt-luu-ghi">Lưu trên máy này. Xóa dữ liệu trình duyệt hoặc đổi máy thì không còn.</p>
        <ul class="bt-luu-ds">${ds.map((b) => {
          const d = DS_DE.find((x) => x.id === b.de), s = BOOKS[d.sach] || {};
          const dungDS = b.ds.reduce((t, x) => t + x, 0), tongDS = b.tongDS.reduce((t, x) => t + x, 0);
          return `<li>
            <div class="bt-luu-chu">
              <b lang="vi">${esc(b.ten)}</b>
              <span><span>Đề ${d.so}</span> · <span>${esc(s.cuon || "")}</span> · <time>${esc(ngayGio(b.luc))}</time></span>
              <span class="bt-luu-diem"><span>Trắc nghiệm ${b.tn}/${b.tongTN}</span> · <span>Đúng sai ${dungDS}/${tongDS} ý</span></span>
            </div>
            <div class="bt-luu-nut">
              <button type="button" class="nut nut-vien" data-bt-xem="${b.luc}">Xem lại</button>
              <button type="button" class="bt-xoa" data-bt-xoa="${b.luc}" aria-label="Xóa bài này">Xóa</button>
            </div>
          </li>`;
        }).join("")}</ul>
        ${tatCa.length > ds.length ? `<button type="button" class="bt-xem-het" data-bt-het>Xem tất cả bài đã lưu (${tatCa.length})</button>` : ""}
      </div>`;
  }

  // Mở lại bài đã lưu: mở đúng đề, điền lại lựa chọn rồi chấm như lúc nộp
  function moBaiDaLuu(b) {
    const f = form;
    b.chon.tn.forEach((v, i) => { const x = f.querySelector(`[name="tn-${i}"][value="${v}"]`); if (x) x.checked = true; });
    b.chon.ds.forEach((hang, i) => hang.forEach((v, k) => { const x = v && f.querySelector(`[name="ds-${i}-${k}"][value="${v}"]`); if (x) x.checked = true; }));
    capNhatDem();
    nopBai(b);
  }

  $("[data-bt-luu]").addEventListener("click", (e) => {
    const xem = e.target.closest("[data-bt-xem]"), xoa = e.target.closest("[data-bt-xoa]");
    if (e.target.closest("[data-bt-het]")) { moHet = true; veBaiDaLuu(); return; }
    if (xem) {
      choXem = docLuu().find((b) => String(b.luc) === xem.dataset.btXem) || null;
      if (choXem) location.hash = "#" + choXem.de;
    } else if (xoa && confirm(dich("Xóa bài đã lưu này?"))) {
      ghiLuu(docLuu().filter((b) => String(b.luc) !== xoa.dataset.btXoa));
      veBaiDaLuu();
    }
  });

  function lamLai() {
    moDe(de.id);
  }

  /* ---------- Chuyển màn theo địa chỉ #ma-de ---------- */
  function moDe(id) {
    de = DS_DE.find((d) => d.id === id);
    if (!de) return veManChon();
    daNop = false;
    $("[data-bt-cuon]").textContent = tenSach(de.sach);
    $("[data-bt-ten]").textContent = `Đề ${de.so}`;
    document.title = `Đề ${de.so} – ${BOOKS[de.sach] ? BOOKS[de.sach].ten : ""} – Bài tập – Mình Kể Nớ Nghe`;
    hopKetQua.hidden = true;
    hopKetQua.innerHTML = "";
    form.classList.remove("da-nop");
    veDe();
    capNhatDem();
    thanhNop.hidden = false;
    manChon.hidden = true;
    manLam.hidden = false;
    document.body.classList.add("bt-dang-lam");
    window.scrollTo(0, 0);
    if (choXem && choXem.de === id) { const b = choXem; choXem = null; moBaiDaLuu(b); }
  }

  function veManChon() {
    de = null;
    manLam.hidden = true;
    manChon.hidden = false;
    document.body.classList.remove("bt-dang-lam");
    document.title = "Bài tập – Mình Kể Nớ Nghe";
    veBaiDaLuu();
    window.scrollTo(0, 0);
  }

  function theoDiaChi() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && DS_DE.some((d) => d.id === id)) moDe(id);
    else veManChon();
  }

  form.addEventListener("change", capNhatDem);
  $("[data-bt-nop]").addEventListener("click", () => nopBai());
  window.addEventListener("hashchange", theoDiaChi);

  veDanhSach();
  theoDiaChi();
})();
