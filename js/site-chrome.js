// ===== RAYTON - Shared site chrome (nav + footer) =====
// Injects a single, consistent navbar and footer into every page so they are
// maintained in one place. Runs as a blocking script placed right after the
// <div id="site-header"></div> placeholder; fills the header immediately and
// the footer once the DOM is parsed.

(function () {
  'use strict';

  var path = location.pathname;
  var inSub = /\/(pages|products)\//.test(path);
  var base = inSub ? '../' : '';
  var file = (path.split('/').pop() || 'index.html').toLowerCase();
  if (file === '') file = 'index.html';

  // --- Nav model ------------------------------------------------------------
  var NAV = [
    { label: 'PRODUCTS', href: base + 'products/falcon.html',
      match: ['index.html', 'falcon.html', 'robin.html', 'hummingbird.html'],
      children: [
        { label: 'Falcon',      href: base + 'products/falcon.html' },
        { label: 'Robin',       href: base + 'products/robin.html' },
        { label: 'Hummingbird', href: base + 'products/hummingbird.html' }
      ] },
    { label: 'SOFTWARE',     href: base + 'pages/software.html',     match: ['software.html'] },
    { label: 'APPLICATIONS', href: base + 'pages/applications.html', match: ['applications.html'] },
    { label: 'MEDIA',        href: base + 'pages/media.html',        match: ['media.html', 'news.html', 'video.html'] },
    { label: 'CONTACT',      href: base + 'contact.html?src=nav',     match: ['contact.html', 'contact-thanks.html'], cta: true }
  ];

  function navLinksHtml() {
    return NAV.map(function (item) {
      var classes = [];
      if (item.match.indexOf(file) !== -1) classes.push('active');
      if (item.cta) classes.push('nav-cta');
      var attr = classes.length ? ' class="' + classes.join(' ') + '"' : '';
      if (item.children) {
        var sub = item.children.map(function (c) {
          return '<a href="' + c.href + '">' + c.label + '</a>';
        }).join('');
        return '<li class="nav-item has-children">' +
          '<a href="' + item.href + '"' + attr + '>' + item.label + '</a>' +
          '<div class="nav-dropdown">' + sub + '</div></li>';
      }
      return '<li class="nav-item"><a href="' + item.href + '"' + attr + '>' + item.label + '</a></li>';
    }).join('');
  }

  var headerHtml =
    '<nav class="navbar">' +
      '<div class="container">' +
        '<a href="' + base + 'index.html" class="nav-logo">' +
          '<div><span class="logo-text">RAYTON</span>' +
          '<span class="logo-sub">Sensor Solutions</span></div>' +
        '</a>' +
        '<ul class="nav-links">' + navLinksHtml() + '</ul>' +
        '<div class="lang-switcher">' +
          '<button class="lang-btn" id="lang-toggle">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
            '</svg>' +
            '<span id="lang-current">KR</span>' +
          '</button>' +
          '<div class="lang-dropdown" id="lang-dropdown">' +
            '<button class="lang-option active" data-lang="kr">한국어</button>' +
            '<button class="lang-option" data-lang="en">English</button>' +
          '</div>' +
        '</div>' +
        '<a class="nav-cta-mobile" href="' + base + 'contact.html?src=nav">CONTACT</a>' +
        '<button class="nav-toggle" aria-label="메뉴"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</nav>';

  var footerHtml =
    '<footer class="footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<div class="logo-text">RAYTON</div>' +
            '<span class="logo-sub">Sensor Solutions</span>' +
            '<p>Seyond LiDAR의 한국 총판사로서 다양한 산업군에 최적의 LiDAR 솔루션을 제공합니다.</p>' +
          '</div>' +
          '<div><h4>Products</h4><ul>' +
            '<li><a href="' + base + 'index.html">Falcon</a></li>' +
            '<li><a href="' + base + 'index.html">Robin</a></li>' +
            '<li><a href="' + base + 'index.html">Hummingbird</a></li>' +
          '</ul></div>' +
          '<div><h4>Company</h4><ul>' +
            '<li><a href="' + base + 'pages/applications.html">Applications</a></li>' +
            '<li><a href="' + base + 'pages/media.html">Media</a></li>' +
          '</ul></div>' +
          '<div><h4>Contact</h4><ul>' +
            '<li>Rayton Inc</li>' +
            '<li>620, Teheranro 501</li>' +
            '<li>Gangnam-gu, Seoul, Korea</li>' +
            '<li><a href="mailto:info@rayton.ai">info@rayton.ai</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; 2026 Rayton Inc. All rights reserved.</span>' +
          '<span>Seyond LiDAR Korea</span>' +
        '</div>' +
      '</div>' +
    '</footer>';

  // --- Inject header now --------------------------------------------------
  var headerSlot = document.getElementById('site-header');
  if (headerSlot) {
    headerSlot.innerHTML = headerHtml;
    wireNav();
  }

  function wireNav() {
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    var isMobile = function () { return window.matchMedia('(max-width: 768px)').matches; };

    if (navToggle) {
      navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
        navToggle.classList.toggle('active');
      });
    }

    function closeMenu() {
      navLinks.classList.remove('open');
      if (navToggle) navToggle.classList.remove('active');
      navLinks.querySelectorAll('.nav-item.open').forEach(function (li) {
        li.classList.remove('open');
      });
    }

    // Products (has-children): on mobile the first tap opens the sub-list
    // (blocking navigation and the close-menu handler); a second tap follows the link.
    navLinks.querySelectorAll('.has-children > a').forEach(function (parentLink) {
      parentLink.addEventListener('click', function (e) {
        if (isMobile() && !parentLink.parentElement.classList.contains('open')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          parentLink.parentElement.classList.add('open');
        }
      });
    });

    // Any real navigation closes the mobile menu.
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // --- Inject footer + back-to-top once DOM is ready --------------------
  function injectFooter() {
    var footerSlot = document.getElementById('site-footer');
    if (footerSlot && !footerSlot.dataset.filled) {
      footerSlot.innerHTML = footerHtml;
      footerSlot.dataset.filled = '1';
    }
    if (!document.querySelector('.back-to-top')) {
      var btn = document.createElement('button');
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', '맨 위로');
      btn.textContent = '↑';
      document.body.appendChild(btn);
    }
  }

  // --- Fit "Sensor Solutions" to the exact width of "RAYTON" ------------
  // Solves letter-spacing so the visible glyph widths match (each element's
  // trailing letter-spacing is excluded from the comparison).
  function fitLogoSub() {
    document.querySelectorAll('.nav-logo, .footer-brand').forEach(function (box) {
      var main = box.querySelector('.logo-text');
      var sub = box.querySelector('.logo-sub');
      if (!main || !sub || !sub.offsetWidth) return;
      sub.style.letterSpacing = '0px';
      var mainLs = parseFloat(getComputedStyle(main).letterSpacing) || 0;
      var target = main.getBoundingClientRect().width - mainLs;
      var base = sub.getBoundingClientRect().width;
      var n = sub.textContent.length;
      if (n > 1) sub.style.letterSpacing = ((target - base) / (n - 1)) + 'px';
    });
  }

  function initLogoFit() {
    fitLogoSub();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLogoSub);
    window.addEventListener('resize', fitLogoSub);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { injectFooter(); initLogoFit(); });
  } else {
    injectFooter();
    initLogoFit();
  }
})();
