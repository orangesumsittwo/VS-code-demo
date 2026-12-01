/* ==========================================================
   蜀韵·成都  公共交互脚本 main.js
   功能：导航当前页高亮 / 汉堡菜单 / 回到顶部 / 首页轮播
   ========================================================== */
(function () {
  "use strict";

  /* ---------- 1. 导航：按当前文件名自动高亮 ---------- */
  var navLinks = document.querySelectorAll('.nav-links a');
  var current = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === current) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });

  /* ---------- 2. 移动端汉堡菜单 ---------- */
  var burger = document.getElementById('burger');
  var navBox = document.getElementById('navLinks');
  if (burger && navBox) {
    burger.addEventListener('click', function () {
      navBox.classList.toggle('open');
    });
    // 点击链接后收起菜单
    navLinks.forEach(function (a) {
      a.addEventListener('click', function () { navBox.classList.remove('open'); });
    });
  }

  /* ---------- 3. 回到顶部：滚动超过 500px 显示 ---------- */
  var toTop = document.getElementById('toTop');
  function onScroll() {
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4. 首页 Banner 轮播（通用驱动） ---------- */
  var slides = document.querySelectorAll('.banner .slide');
  var dots = document.querySelectorAll('.banner-dots .dot');
  var prev = document.querySelector('.banner-arrow.prev');
  var next = document.querySelector('.banner-arrow.next');
  if (slides.length > 1) {
    var idx = 0, timer = null;

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === idx); });
      dots.forEach(function (d, k) { d.classList.toggle('active', k === idx); });
    }
    function auto() { timer = setInterval(function () { show(idx + 1); }, 4500); }
    function stop() { clearInterval(timer); }

    if (prev) prev.addEventListener('click', function () { stop(); show(idx - 1); auto(); });
    if (next) next.addEventListener('click', function () { stop(); show(idx + 1); auto(); });
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { stop(); show(k); auto(); });
    });
    show(0);
    auto();
  }
})();
