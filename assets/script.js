// Augustus homepage reproduction — small interaction layer
// (mobile menu, nav dropdowns, testimonial carousel, marble tabs, cookie bar)

document.addEventListener('DOMContentLoaded', function () {
  /* ---------- Mobile menu toggle ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ---------- Desktop dropdown nav (click to open, click outside to close) ---------- */
  var navItems = document.querySelectorAll('.primary-nav .nav-item');
  navItems.forEach(function (item) {
    var trigger = item.querySelector('button');
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      navItems.forEach(function (other) { other.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });
  document.addEventListener('click', function (e) {
    navItems.forEach(function (item) {
      if (!item.contains(e.target)) item.classList.remove('open');
    });
  });

  /* ---------- Testimonial carousel (autoplay ~10s, matches source config) ---------- */
  var slider = document.getElementById('testimonialSlider');
  if (slider) {
    var slides = slider.querySelectorAll('.testimonial-slide');
    var dots = slider.querySelectorAll('.testimonial-dots button');
    var current = 0;
    var timer = null;

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    function startAutoplay() {
      clearInterval(timer);
      timer = setInterval(function () { goTo(current + 1); }, 10000);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goTo(i);
        startAutoplay();
      });
    });

    startAutoplay();
  }

  /* ---------- Marble product tabs ---------- */
  var tabsWrap = document.getElementById('marbleTabs');
  if (tabsWrap) {
    var tabs = tabsWrap.querySelectorAll('button');
    var panels = document.querySelectorAll('.marble-panel');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-panel');
        tabs.forEach(function (t) { t.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelector('.marble-panel[data-panel="' + target + '"]').classList.add('active');
      });
    });
  }

  /* ---------- Cookie consent bar ---------- */
  var cookieBar = document.getElementById('cookieBar');
  var cookieOkay = document.getElementById('cookieOkay');
  if (cookieBar && cookieOkay) {
    try {
      if (!localStorage.getItem('augustus-cookie-consent')) {
        cookieBar.classList.add('visible');
      }
    } catch (e) {
      cookieBar.classList.add('visible');
    }
    cookieOkay.addEventListener('click', function () {
      cookieBar.classList.remove('visible');
      try { localStorage.setItem('augustus-cookie-consent', '1'); } catch (e) {}
    });
  }
});
