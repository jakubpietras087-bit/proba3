/* Shared site chrome — header & footer for subpages */
(function () {
  var path = window.location.pathname.split('/').pop() || 'index.html';

  function isActive(href) {
    if (href === path) return ' active';
    return '';
  }

  var socialSvg = {
    tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>'
  };

  function socialLinks() {
    return (
      '<a href="https://tiktok.com/@spgroby" class="social-link" aria-label="Profil TikTok" target="_blank" rel="noopener noreferrer" title="TikTok">' + socialSvg.tt + '</a>' +
      '<a href="https://instagram.com/spgroby" class="social-link" aria-label="Profil Instagram" target="_blank" rel="noopener noreferrer" title="Instagram">' + socialSvg.ig + '</a>' +
      '<a href="https://facebook.com/spgroby" class="social-link" aria-label="Profil Facebook" target="_blank" rel="noopener noreferrer" title="Facebook">' + socialSvg.fb + '</a>'
    );
  }

  window.SP_GROBY_HEADER = (
    '<header class="header" id="top">' +
      '<div class="container header-inner">' +
        '<a href="index.html" class="logo">' +
          '<div class="logo-icon">✞</div>' +
          '<div>SP Groby<span class="logo-sub">Warszawa i okolice</span></div>' +
        '</a>' +
        '<div class="header-right">' +
          '<div class="header-social" aria-label="Media społecznościowe">' + socialLinks() + '</div>' +
          '<button class="menu-toggle" aria-label="Otwórz menu" aria-expanded="false">☰</button>' +
          '<nav class="nav" id="main-nav">' +
            '<a href="index.html"' + isActive('index.html') + '>Start</a>' +
            '<a href="uslugi.html"' + isActive('uslugi.html') + '>Usługi</a>' +
            '<a href="cennik.html"' + isActive('cennik.html') + '>Cennik</a>' +
            '<a href="galeria.html"' + isActive('galeria.html') + '>Galeria</a>' +
            '<a href="cmentarze.html"' + isActive('cmentarze.html') + '>Cmentarze</a>' +
            '<a href="kontakt.html"' + isActive('kontakt.html') + '>Kontakt</a>' +
            '<div class="nav-social-mobile" aria-label="Social media">' + socialLinks() + '</div>' +
            '<a href="kontakt.html" class="nav-cta">Zamów usługę</a>' +
          '</nav>' +
        '</div>' +
      '</div>' +
    '</header>'
  );

  window.SP_GROBY_FOOTER = (
    '<footer class="footer-premium">' +
      '<div class="container">' +
        '<div class="footer-columns">' +
          '<div class="footer-brand">' +
            '<a href="index.html" class="logo" style="color:var(--accent-gold)"><div class="logo-icon">✞</div><div>SP Groby</div></a>' +
            '<p style="margin-top:14px;font-size:0.9rem;color:var(--text-muted);line-height:1.7;max-width:280px">Profesjonalna opieka nad grobami w Warszawie i okolicach. Jesteśmy do dyspozycji całą dobę.</p>' +
            '<div class="footer-social-block" style="margin-top:24px">' +
              '<h4>Śledź nas</h4>' +
              '<div class="footer-social-grid">' + socialLinks() + '</div>' +
            '</div>' +
          '</div>' +
          '<div><h4>Cmentarze · Warszawa</h4><ul>' +
            '<li><a href="cmentarze.html">Powązki</a></li>' +
            '<li><a href="cmentarze.html">Bródnowski</a></li>' +
            '<li><a href="cmentarze.html">Północny / Wólka Węglowa</a></li>' +
            '<li><a href="cmentarze.html">Wojskowy</a></li>' +
            '<li><a href="cmentarze.html">Pełna lista →</a></li>' +
          '</ul></div>' +
          '<div><h4>Firma</h4><ul>' +
            '<li><a href="uslugi.html">Usługi</a></li>' +
            '<li><a href="kontakt.html">Kontakt</a></li>' +
            '<li><a href="tel:+48577614775">577 614 775</a></li>' +
            '<li><a href="mailto:spgrobysp@gmail.com">spgrobysp@gmail.com</a></li>' +
          '</ul></div>' +
          '<div><h4>Prawne</h4><ul>' +
            '<li><a href="polityka-prywatnosci.html">Polityka prywatności</a></li>' +
            '<li><a href="polityka-prywatnosci.html#cookies">Cookies</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 SP Groby · Pielęgnacja Grobów Warszawa. Wszelkie prawa zastrzeżone.</span>' +
          '<span>Made with love for those we remember</span>' +
        '</div>' +
      '</div>' +
    '</footer>' +
    '<a href="tel:+48577614775" class="floating-phone" title="Zadzwoń teraz" aria-label="Zadzwoń: 577 614 775">📞</a>' +
    '<div class="cookie-banner">' +
      '<div class="cookie-inner">' +
        '<p>Ta strona używa plików cookies. <a href="polityka-prywatnosci.html">Polityka prywatności</a></p>' +
        '<button class="btn btn-gold btn-sm cookie-accept">Akceptuję</button>' +
      '</div>' +
    '</div>'
  );
})();
