/* Khung chat hỏi đáp ở góc dưới bên phải, có trên mọi trang.
   - Người hỏi gõ tự do (có dấu, không dấu, tiếng Huế, gõ sai chút cũng được) hoặc bấm câu gợi ý.
   - Không dùng AI: so câu hỏi với từ khóa trong data/tro-chuyen.js, chọn chủ đề khớp nhất rồi trả lời sẵn.
   - Không hiểu thì nói thẳng, đưa 3 câu gần nhất và cách liên hệ quản trị viên.
   - Không gửi tin nhắn đi đâu, không lưu lại.
   Câu trả lời, từ khóa sửa ở data/tro-chuyen.js. File đó chỉ tải khi người xem mở khung chat. */
(function () {
  const EN = window.NGON_NGU === "en";
  const PHIEN_BAN = (document.currentScript.src.split("?")[1] || "");
  const SO_DT = "0764432610", SO_DT_DEP = "0764 432 610";
  const MESSENGER = "https://m.me/61584367916503";

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const chu = (x, en = EN) => (typeof x === "string" ? x : (en && x.en) || x.vi || "");

  /* ---------- Nút tròn và khung chat ---------- */
  const nut = document.createElement("button");
  nut.type = "button";
  nut.className = "tc-nut";
  nut.setAttribute("aria-expanded", "false");
  nut.setAttribute("aria-label", "Mở khung hỏi đáp");
  nut.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H11l-4.5 3.6V17.500H4A1.500 1.500 0 0 1 2.500 16V7A1.500 1.500 0 0 1 4 5.500z"/><path d="M8 11.500h.01M12 11.500h.01M16 11.500h.01" stroke-width="2.800"/></svg>';
  document.body.appendChild(nut);

  let khung = null, dong = null, o = null, D = null, dangMo = false, daChao = false;

  function taoKhung() {
    khung = document.createElement("section");
    khung.className = "tc-khung";
    khung.hidden = true;
    khung.setAttribute("role", "dialog");
    khung.setAttribute("aria-label", "Hỏi đáp");
    khung.innerHTML = `
      <header class="tc-dau">
        <img src="assets/images/logo.jpg" alt="" width="38" height="38">
        <div><b>Mình Kể Nớ Nghe</b><small>Trả lời tự động</small></div>
        <button type="button" class="tc-dong" aria-label="Đóng khung hỏi đáp">×</button>
      </header>
      <div class="tc-dong-tin" role="log" aria-live="polite"></div>
      <form class="tc-go">
        <input type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="Gõ câu hỏi của bạn" aria-label="Gõ câu hỏi của bạn">
        <button type="submit" aria-label="Gửi"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.400 20.400 21 12 3.400 3.600l-.01 6.500L15 12 3.390 13.900z"/></svg></button>
      </form>
      <div class="tc-lien-he">
        <a href="${MESSENGER}" target="_blank" rel="noopener">Nhắn quản trị viên ↗</a>
        <a href="tel:${SO_DT}">Gọi ${SO_DT_DEP}</a>
      </div>`;
    document.body.appendChild(khung);
    dong = khung.querySelector(".tc-dong-tin");
    o = khung.querySelector("input");
    khung.querySelector(".tc-dong").addEventListener("click", dongChat);
    khung.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const cau = o.value.trim();
      if (!cau) return;
      o.value = "";
      hoi(cau);
    });
    dong.addEventListener("click", (e) => {
      const goiY = e.target.closest("[data-tc-hoi]");
      if (goiY) { hoi(goiY.textContent, goiY.dataset.tcHoi); return; }
      const a = e.target.closest("a[data-tc-di]");
      if (a) diToi(a, e);
    });
  }

  // Nút trong câu trả lời: mở booklet ngay tại trang nếu trang này có trình đọc, còn lại đi theo đường dẫn
  function diToi(a, e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const u = new URL(a.href);
    if (u.searchParams.get("sach") && window.MoSach) {
      e.preventDefault();
      dongChat();
      MoSach(u.searchParams.get("sach"), u.searchParams.get("bai"));
    } else if (u.origin === location.origin && u.pathname === location.pathname && u.hash) {
      dongChat(); // đang ở đúng trang đó rồi: chỉ đổi phần sau dấu #, trang bản đồ tự mở nơi được chọn
    }
  }

  function them(html, ai) {
    const p = document.createElement("div");
    p.className = "tc-tin " + ai;
    p.innerHTML = html;
    dong.appendChild(p);
    dong.scrollTop = dong.scrollHeight;
    return p;
  }

  const nutBam = (ds, tiengAnh = EN) => !ds || !ds.length ? "" : `<div class="tc-hang">${ds.map(([vi, en, url]) => {
    const ngoai = /^https?:/.test(url);
    return `<a class="tc-di" href="${esc(url)}"${ngoai ? ' target="_blank" rel="noopener"' : " data-tc-di"}>${esc(tiengAnh ? en : vi)}${ngoai ? " ↗" : /^tel:/.test(url) ? "" : " →"}</a>`;
  }).join("")}</div>`;
  const goiYHoi = (ds, tiengAnh = EN) => `<div class="tc-hang">${ds.map((c) =>
    `<button type="button" class="tc-goi-y" data-tc-hoi="${esc(c.id)}">${esc(chu(c.hoi, tiengAnh))}</button>`).join("")}</div>`;
  // Hỏi bằng tiếng nào thì trả lời bằng tiếng đó, không phân biệt được thì theo ngôn ngữ của trang
  const laTiengAnh = (s) => /\b(how|what|where|who|when|why|which|is|are|does|please|your|you)\b/i.test(s) && /^[\x00-\x7F‐-‧]*$/.test(s)
    ? true : /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(s) ? false : EN;

  function tai(src) {
    return new Promise((xong, loi) => {
      const s = document.createElement("script");
      s.src = src + (PHIEN_BAN ? "?" + PHIEN_BAN : "");
      s.onload = xong; s.onerror = loi;
      document.head.appendChild(s);
    });
  }

  async function moChat() {
    if (!khung) taoKhung();
    khung.hidden = false;
    dangMo = true;
    nut.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("dang-chat");
    requestAnimationFrame(() => khung.classList.add("mo"));
    if (matchMedia("(hover: hover)").matches) o.focus(); // điện thoại: không bật bàn phím ngay
    if (!daChao) {
      daChao = true;
      try {
        await Promise.all([window.TRO_CHUYEN ? null : tai("data/tro-chuyen.js"), window.BOOKS ? null : tai("js/books.js")]);
        D = chuanBi(window.TRO_CHUYEN);
        them(esc(chu(D.chao)) + goiYHoi(D.goiY.map(timId).filter(Boolean)), "may");
      } catch (e) {
        daChao = false;
        them(EN ? "The answers could not be loaded. Please check your connection or use the links below."
                : "Chưa tải được phần trả lời. Bạn kiểm tra mạng, hoặc liên hệ theo hai nút bên dưới nhé.", "may");
      }
    }
  }

  function dongChat() {
    if (!dangMo) return;
    dangMo = false;
    khung.classList.remove("mo");
    nut.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("dang-chat");
    setTimeout(() => { if (!dangMo) khung.hidden = true; }, 220);
    nut.focus({ preventScroll: true });
  }
  nut.addEventListener("click", () => (dangMo ? dongChat() : moChat()));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dangMo && khung.contains(document.activeElement)) { e.stopPropagation(); dongChat(); } }, true);

  /* ---------- Hiểu câu hỏi ---------- */
  // Tiếng Huế có dấu → tiếng phổ thông
  const TIENG_HUE = { "mô": "đâu", "răng": "sao", "rứa": "vậy", "chừ": "giờ", "tui": "tôi", "coi": "xem", "ngó": "xem", "mần": "làm", "nớ": "đó", "ni": "này" };
  // Viết tắt thường gặp
  const VIET_TAT = { ko: "khong", k: "khong", hok: "khong", hong: "khong", dc: "duoc", dk: "duoc", bt: "bai tap", nk: "nhat ky", bd: "ban do",
    fb: "facebook", sdt: "so dien thoai", dt: "dien thoai", ad: "admin", mk: "mat khau", ls: "lich su", vh: "van hoa", dl: "dia ly" };
  // Từ đệm, không giúp đoán chủ đề
  const TU_DEM = new Set(("toi minh ban la co thi o dau sao gi cho the nao lam muon duoc khong a nhe voi va cua vay rua ri hi " +
    "de o mot cac nhung nay kia do xem the to is a an of in on do does i you me my it can how what where").split(" "));

  const boDau = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
  function chuan(cau) {
    const coDau = cau.toLowerCase().normalize("NFC").replace(/[\p{L}]+/gu, (w) => TIENG_HUE[w] || w);
    const tu = boDau(coDau).split(" ").map((w) => VIET_TAT[w] || w).join(" ").split(" ");
    // Không dấu: "o mo", "mo rua" là "ở mô", "mô rứa"; còn "mo booklet" là "mở booklet"
    return tu.map((w, i) => {
      const sau = tu[i + 1];
      if (w === "mo" && (!sau || ["rua", "ri", "hi", "he", "the", "vay", "nhi"].includes(sau))) return "dau";
      if (w === "rang" && (i === 0 || ["khong", "ma", "lai", "gui", "doc"].includes(sau))) return "sao";
      return w;
    }).filter(Boolean);
  }

  // Hai từ giống nhau, cho phép gõ sai 1 chữ khi từ đủ dài
  function giong(a, b) {
    if (a === b) return 1;
    if (a.length < 4 || b.length < 4 || Math.abs(a.length - b.length) > 1) return 0;
    let i = 0, j = 0, sai = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++sai > 1) return 0;
      if (a.length > b.length) i++;
      else if (a.length < b.length) j++;
      else if (a[i + 1] === b[j] && a[i] === b[j + 1]) { i += 2; j += 2; } // đảo 2 chữ: "bookelt"
      else { i++; j++; }
    }
    return sai + (a.length - i) + (b.length - j) <= 1 ? 0.8 : 0;
  }
  const coTu = (ds, w) => ds.reduce((m, x) => Math.max(m, giong(x, w)), 0);

  // Điểm của một chủ đề: cụm từ khóa dài khớp nguyên cụm được nhiều điểm nhất
  function cham(cau, tuKhoa) {
    const cauNoi = ` ${cau.join(" ")} `;
    const diem = tuKhoa.map((cum) => {
      const nang = Math.pow(cum.length, 1.3);
      if (cauNoi.includes(` ${cum.join(" ")} `)) return nang;
      const khop = cum.map((w) => coTu(cau, w));
      if (!khop.every(Boolean)) return 0;
      // Đủ từ nhưng không liền nhau: đúng thứ tự được nhiều điểm hơn ("không tải được" khác "tải được không")
      const cho = cum.map((w) => cau.findIndex((x) => giong(x, w)));
      const dungThuTu = cho.every((v, i) => !i || v > cho[i - 1]);
      return nang * (cum.length > 1 ? (dungThuTu ? 0.7 : 0.4) : 1) * Math.min(...khop);
    }).sort((a, b) => b - a);
    const nhat = diem[0] || 0;
    return nhat + 0.25 * diem.slice(1, 4).reduce((t, x) => t + x, 0);
  }

  const timId = (id) => D && D.tatCa.find((c) => c.id === id) || (window.TRO_CHUYEN.chuDe.find((c) => c.id === id));

  // Gộp chủ đề về web với 16 bài học thành một danh sách để tìm chung
  function chuanBi(T) {
    const khoa = (s) => String(s || "").split("|").map((x) => chuan(x)).filter((x) => x.length);
    const chuDe = T.chuDe.map((c) => ({ ...c, khoa: khoa(c.tu) }));
    const bai = [];
    Object.entries(window.BOOKS || {}).forEach(([idSach, sach]) => sach.bai.forEach((b) => {
      const x = T.bai[b.ma];
      if (!x) return;
      const nut = [["Đọc bài này", "Read this lesson", `booklet.html?sach=${idSach}&bai=${b.ma}`]];
      if (x.noi) nut.push(["Xem trên bản đồ", "See it on the map", `ban-do.html#${x.noi}`]);
      if (x.co360) nut.push(["Cảnh 360°", "360° view", `ban-do.html#xem-360-${x.noi}`]);
      if (x.xuaNay) nut.push(["Ảnh xưa và nay", "Then and now", `ban-do.html#xem-xua-nay-${x.noi}`]);
      const soCuon = sach.cuon.replace(/\D/g, "");
      bai.push({
        id: b.ma, khoa: [...khoa(x.tu), chuan(b.ten)], nut,
        hoi: { vi: b.ten, en: x.tenEn },
        dap: { vi: `${x.vi} Bài nằm ở ${sach.cuon}, trang ${b.trang}.`, en: `${x.en} It is in Booklet ${soCuon}, page ${b.trang}.` }
      });
    }));
    const tatCa = [...chuDe, ...bai];
    // Túi từ của mỗi chủ đề, dùng để gợi ý câu gần nhất khi không hiểu
    tatCa.forEach((c) => {
      const laBai = bai.includes(c);
      c.tui = [...new Set(chuan([c.hoi.vi, c.hoi.en, laBai ? c.dap.vi : "", c.khoa.map((k) => k.join(" ")).join(" ")].join(" ")))]
        .filter((w) => w.length > 2 && !TU_DEM.has(w));
    });
    return { chao: T.chao, goiY: T.goiY, khongHieu: T.khongHieu, tatCa };
  }

  function hoi(cauGoc, id) {
    them(esc(cauGoc), "nguoi");
    if (!D) { them(esc(EN ? "Just a moment, the answers are still loading." : "Bạn đợi chút, phần trả lời đang tải."), "may"); return; }
    const cau = chuan(cauGoc);
    let chon = id && D.tatCa.find((c) => c.id === id), nhi = null;
    const en = id ? EN : laTiengAnh(cauGoc);
    if (!chon) {
      const xep = D.tatCa.map((c) => ({ c, d: cham(cau, c.khoa) * (c.nhe ? 0.5 : 1) })).sort((a, b) => b.d - a.d);
      if (xep[0].d >= (xep[0].c.nhe ? 0.45 : 0.95)) chon = xep[0].c;
      // Hai chủ đề ngang điểm: trả lời cái đầu, kèm nút hỏi cái thứ hai
      if (chon && xep[1].d >= xep[0].d * 0.85 && xep[1].d >= 0.95) nhi = xep[1].c;
    }
    if (chon) {
      them(esc(chu(chon.dap, en)).replace(/\n/g, "<br>") + nutBam(chon.nut, en) +
        (nhi ? `<p class="tc-hoi-them">${esc(en ? "Or did you mean:" : "Hay bạn muốn hỏi:")}</p>` + goiYHoi([nhi], en) : ""), "may");
      return;
    }
    const rieng = cau.filter((w) => w.length > 1 && !TU_DEM.has(w));
    const gan = D.tatCa
      .map((c) => ({ c, d: rieng.filter((w) => c.tui.includes(w)).length }))
      .filter((x) => x.d > 0).sort((a, b) => b.d - a.d).slice(0, 3).map((x) => x.c);
    D.goiY.map(timId).forEach((c) => { if (gan.length < 3 && !gan.includes(c)) gan.push(c); });
    them(esc(chu(D.khongHieu, en)) + goiYHoi(gan, en) +
      nutBam([["Nhắn quản trị viên", "Message the admin", MESSENGER], [`Gọi ${SO_DT_DEP}`, `Call ${SO_DT_DEP}`, `tel:${SO_DT}`]], en), "may");
  }
})();
