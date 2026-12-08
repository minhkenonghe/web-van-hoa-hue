/* Trang Bài tập: chọn đề → làm bài → nộp bài → xem kết quả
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
          <span>${d.tracNghiem.length} câu trắc nghiệm · ${d.dungSai.length} câu đúng sai</span>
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
        <legend><span class="bt-so">Câu ${i + 1}.</span> ${esc(c.hoi)}</legend>
        <div class="bt-ds-pa">
          ${c.chon.map((p, k) => `
            <label class="bt-pa" data-pa="${k}">
              <input type="radio" name="tn-${i}" value="${k}">
              <b>${CHU_CAI[k]}</b><span>${esc(p)}</span>
            </label>`).join("")}
        </div>
        <p class="bt-xem-lai">Xem lại booklet trang ${c.trang}</p>
      </fieldset>`;
    });

    h += `<h2 class="bt-phan">Phần II. Đúng sai <small>${de.dungSai.length} câu, mỗi câu 4 ý</small></h2>`;
    de.dungSai.forEach((c, i) => {
      h += `<fieldset class="bt-cau bt-cau-ds" data-ds="${i}">
        <legend><span class="bt-so">Câu ${i + 1}.</span> Chọn Đúng hoặc Sai cho mỗi ý.</legend>
        <p class="bt-dan">${esc(c.dan)}</p>
        ${c.y.map((y, k) => `
          <div class="bt-y" data-y="${k}">
            <p class="bt-y-chu"><b>${Y[k]})</b> ${esc(y.noi)}</p>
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
  function nopBai() {
    if (daNop) return;
    const d = dem();
    if (d.conThieu && !confirm(`Bạn còn ${d.conThieu} chỗ chưa làm. Vẫn nộp bài?`)) return;
    daNop = true;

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

    hopKetQua.innerHTML = `
      <h2>Kết quả</h2>
      <div class="bt-kq-luoi">
        <div class="bt-kq-o bt-kq-chinh"><b>${dungTN}/${de.tracNghiem.length}</b><span>câu trắc nghiệm đúng</span></div>
        ${dungDS.map((r, i) => `<div class="bt-kq-o"><b>${r.dung}/${r.tong}</b><span>ý đúng ở câu đúng sai ${i + 1}</span></div>`).join("")}
      </div>
      <p class="bt-kq-ghi">Đáp án đúng tô xanh, câu chọn sai tô đỏ.</p>
      <div class="bt-kq-nut">
        <button type="button" class="nut nut-chinh" data-bt-lai>Làm lại</button>
        <a class="nut nut-vien" href="#">Chọn đề khác</a>
      </div>`;
    hopKetQua.hidden = false;
    hopKetQua.querySelector("[data-bt-lai]").addEventListener("click", lamLai);
    hopKetQua.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
  }

  function veManChon() {
    de = null;
    manLam.hidden = true;
    manChon.hidden = false;
    document.body.classList.remove("bt-dang-lam");
    document.title = "Bài tập – Mình Kể Nớ Nghe";
    window.scrollTo(0, 0);
  }

  function theoDiaChi() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && DS_DE.some((d) => d.id === id)) moDe(id);
    else veManChon();
  }

  form.addEventListener("change", capNhatDem);
  $("[data-bt-nop]").addEventListener("click", nopBai);
  window.addEventListener("hashchange", theoDiaChi);

  veDanhSach();
  theoDiaChi();
})();
