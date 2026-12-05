/* Dùng chung cho mọi trang */

// Menu thu gọn trên điện thoại
const nutMenu = document.getElementById("nut-menu");
const menu = document.getElementById("menu");
if (nutMenu && menu) {
  nutMenu.addEventListener("click", () => menu.classList.toggle("mo"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("mo")));
}

// Bấm vào bìa sách / thẻ mảng → mở sách
document.querySelectorAll("[data-mo-sach]").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (!window.MoSach) return;
    e.preventDefault();
    MoSach(el.dataset.moSach);
  });
});

// Lá thư "Lời mở đầu": trượt lên khỏi phong bì khi cuộn tới
const thu = document.getElementById("loi-mo-dau");
if (thu) {
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((ds, obs) => {
      if (ds[0].isIntersecting) { thu.classList.add("hien"); obs.disconnect(); }
    }, { threshold: 0.15 }).observe(thu);
  } else {
    thu.classList.add("hien");
  }
}

// Đường dẫn từ mã QR: ?sach=vhls&bai=ls-03 → tự mở sách đúng bài
const thamSo = new URLSearchParams(location.search);
if (thamSo.get("sach") && window.MoSach) {
  MoSach(thamSo.get("sach"), thamSo.get("bai"));
}
