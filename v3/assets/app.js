/* BRUZ preview: shared partials + light interactions.
   In the Shopify build these become Dawn sections/snippets + native theme JS.
   No em dashes in any user-facing string. */
(function () {
  var ICON = {
    search: '<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>',
    account: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    cart: '<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 12.3a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.2L22 7H6"/></svg>'
  };

  var announce =
    '<div class="announce"><div class="row">' +
      '<span><b>Free Shipping</b> across India</span><span class="sep">|</span>' +
      '<span><b>COD</b> available</span><span class="sep">|</span>' +
      '<span><b>7-day</b> returns</span>' +
    '</div></div>';

  var nav =
    '<header class="nav"><div class="container"><div class="nav__inner">' +
      '<div class="nav__left"><a href="home.html" class="navlink">Home</a><a href="home.html#shop" class="navlink">Shop</a></div>' +
      '<a href="home.html" class="wordmark">bruz<span class="dot">.</span></a>' +
      '<div class="nav__right">' +
        '<a href="about.html" class="navlink">About</a><a href="faq.html" class="navlink">FAQ</a>' +
        '<span class="nav__icons">' +
          '<a href="#" aria-label="Search">' + ICON.search + '</a>' +
          '<a href="#" aria-label="Account">' + ICON.account + '</a>' +
          '<a href="#" aria-label="Cart">' + ICON.cart + '<span class="nav__count">0</span></a>' +
        '</span></div>' +
    '</div></div></header>';

  var footer =
    '<footer class="footer"><div class="container"><div class="footer__grid">' +
      '<div><a href="home.html" class="wordmark" style="justify-self:start">bruz<span class="dot">.</span></a>' +
        '<p class="footer__brand body">Bruz makes daily tools. Our first one is a toothbrush.</p></div>' +
      '<div><h4>Explore</h4><ul>' +
        '<li><a href="home.html#shop">Shop</a></li>' +
        '<li><a href="about.html">About</a></li>' +
        '<li><a href="faq.html">FAQ</a></li>' +
        '<li><a href="shipping-policy.html">Shipping Policy</a></li>' +
        '<li><a href="refund-policy.html">Refund Policy</a></li>' +
        '<li><a href="privacy-policy.html">Privacy Policy</a></li>' +
        '<li><a href="terms.html">Terms &amp; Conditions</a></li>' +
      '</ul></div>' +
      '<div><h4>Contact</h4><ul>' +
        '<li><a href="mailto:contact.bruz@gmail.com">contact.bruz@gmail.com</a></li>' +
        '<li><a href="https://instagram.com/bruz.life">Instagram @bruz.life</a></li>' +
      '</ul></div>' +
    '</div><div class="footer__bottom"><span>&copy; 2026 Bruz Life. All rights reserved.</span><span>Made in India</span></div></div></footer>';

  var vbar = '<div class="vbar">Version C &middot; New direction. <a href="index.html">All pages &rsaquo;</a></div>';

  // ---- inject partials ----
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }
  document.body.insertAdjacentHTML('afterbegin', vbar + announce + nav);
  if (!document.body.hasAttribute('data-no-footer')) document.body.insertAdjacentHTML('beforeend', footer);

  // ---- color swatches ----
  document.addEventListener('click', function (e) {
    var sw = e.target.closest('.swatch');
    if (!sw) return;
    e.preventDefault();
    var group = sw.parentNode;
    group.querySelectorAll('.swatch').forEach(function (s) { s.classList.remove('swatch--sel'); });
    sw.classList.add('swatch--sel');
    var label = group.closest('.variant') ? group.closest('.variant').querySelector('.variant__label b') : null;
    if (label && sw.getAttribute('title')) label.textContent = sw.getAttribute('title');
  });

  // ---- PDP gallery thumbs ----
  document.querySelectorAll('.pdp__gallery').forEach(function (g) {
    var main = g.querySelector('.gallery__main .photo__cap');
    g.querySelectorAll('.gallery__thumb').forEach(function (t) {
      t.addEventListener('click', function () {
        g.querySelectorAll('.gallery__thumb').forEach(function (x) { x.classList.remove('sel'); });
        t.classList.add('sel');
        if (main && t.dataset.cap) main.textContent = t.dataset.cap;
      });
    });
  });

  // ---- reviews: gentle auto-advance on mobile (pauses on interaction, respects reduced motion) ----
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.reviews').forEach(function (row) {
    if (reduce) return;
    var paused = false, t;
    ['pointerdown', 'touchstart', 'mouseenter', 'wheel'].forEach(function (ev) {
      row.addEventListener(ev, function () { paused = true; clearInterval(t); }, { passive: true });
    });
    function tick() {
      if (paused) return;
      if (window.innerWidth > 819) return;             // swipe carousel only on mobile
      var w = row.querySelector('.review');
      if (!w) return;
      var step = w.getBoundingClientRect().width + 24;
      var atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 5;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: 'smooth' });
    }
    t = setInterval(tick, 4500);
  });

  // ---- accent switcher (preview only) ----
  var SHADES = [
    { name: 'Copper',  hex: '#C77B3C' },
    { name: 'Bronze',  hex: '#B5713A' },
    { name: 'Steel',   hex: '#A89A82' },
    { name: 'Rose',    hex: '#C08457' },
    { name: 'Original',hex: '#C4A26E' }
  ];
  function hexToRgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function apply(hex) {
    document.documentElement.style.setProperty('--accent', hex);
    document.documentElement.style.setProperty('--accent-line', hexToRgba(hex, 0.55));
    try { localStorage.setItem('bruz-accent', hex); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('bruz-accent'); } catch (e) {}
  if (saved) apply(saved);

  var sw = el('<div class="acsw"><div class="acsw__label">Accent</div><div class="acsw__row"></div></div>');
  var row = sw.querySelector('.acsw__row');
  SHADES.forEach(function (s) {
    var d = el('<div class="acsw__dot" title="' + s.name + '"></div>');
    d.style.background = s.hex;
    if ((saved || '#C77B3C') === s.hex) d.classList.add('sel');
    d.addEventListener('click', function () {
      apply(s.hex);
      row.querySelectorAll('.acsw__dot').forEach(function (x) { x.classList.remove('sel'); });
      d.classList.add('sel');
    });
    row.appendChild(d);
  });
  document.body.appendChild(sw);
})();
