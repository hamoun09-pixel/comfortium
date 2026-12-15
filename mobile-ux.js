/* Mobile : barre d'actions fixe (Appeler / Mes subventions / Soumission), en-tête compact,
   bouton CALOR et bannière des témoins repositionnés pour ne plus cacher le contenu. */
(function () {
  'use strict';
  var BP = 760;
  var onIndex = /(^\/$|\/index\.html$)/.test(location.pathname) || location.pathname === '';
  var onCalc = /calculateur-subvention\.html$/.test(location.pathname);
  var L = {
    fr: { call: 'Appeler', sub: 'Mes subventions', quote: 'Soumission', aria: 'Actions rapides' },
    en: { call: 'Call', sub: 'My rebates', quote: 'Quote', aria: 'Quick actions' }
  };
  var ICON = {
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    sub: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 19h0"/>',
    quote: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'
  };
  function lang() { return (document.documentElement.lang || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr'; }

  var css =
    '.cmx-bar{display:none}' +
    '@media (max-width:' + BP + 'px){' +
      /* En-tête compact : une seule rangée, logo + langue */
      '.premium-header .utility-bar{display:none!important}' +
      '.premium-header .premium-nav{min-height:0!important;padding:8px 14px!important;gap:10px!important;flex-wrap:nowrap!important;align-items:center!important}' +
      '.premium-header .premium-brand{flex:1 1 auto!important;min-width:0!important}' +
      '.premium-header .premium-brand img{max-height:44px!important;width:auto!important}' +
      '.premium-header .premium-cta{display:none!important}' +
      '#comfortium-language-switch{flex:0 0 auto!important;transform:scale(.9);transform-origin:right center}' +
      /* Barre d’actions fixe */
      '.cmx-bar{display:grid;grid-template-columns:1fr 1.25fr 1fr;position:fixed;left:0;right:0;bottom:0;z-index:10030;background:#102e27;border-top:1px solid rgba(232,215,179,.35);padding:6px 6px calc(6px + env(safe-area-inset-bottom));gap:6px;box-shadow:0 -6px 20px rgba(14,31,26,.18)}' +
      '.cmx-bar a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:50px;border-radius:10px;color:#f5f0e6;text-decoration:none;font:700 11.5px/1.1 Arial,Helvetica,sans-serif;letter-spacing:.01em}' +
      '.cmx-bar a.cmx-main{background:#f5f2ea;color:#102e27}' +
      '.cmx-bar a:focus-visible{outline:2px solid #c6b69c;outline-offset:2px}' +
      '.cmx-bar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}' +
      'body.cmx-on{padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}' +
      /* CALOR au-dessus de la barre, plus petit, sans chevaucher les actions */
      'body.cmx-on #chatBubble{bottom:calc(74px + env(safe-area-inset-bottom))!important;right:12px!important}' +
      'body.cmx-on #chatWindow{bottom:calc(132px + env(safe-area-inset-bottom))!important;height:min(560px,calc(100dvh - 150px))!important;max-height:calc(100dvh - 150px)!important}' +
      'body.cmx-on .chat-toggle{bottom:calc(74px + env(safe-area-inset-bottom))!important;right:12px!important;height:44px!important;padding:0 14px 0 6px!important;gap:8px!important}' +
      'body.cmx-on .chat-toggle-icon{width:30px!important;height:30px!important}' +
      'body.cmx-on #chatToggleSub{display:none!important}' +
      'body.cmx-typing .chat-toggle{display:none!important}' +
      /* Calculateur : le formulaire remonte dans le premier écran */
      'body.cmx-calc .hero{min-height:0!important;padding-top:20px!important;padding-bottom:22px!important}' +
      'body.cmx-calc .hero h1{font-size:34px!important;line-height:1.08!important;margin:12px 0!important}' +
      'body.cmx-calc .hero .hero-sub{font-size:15px!important;line-height:1.5!important}' +
      /* Quand un champ de formulaire a le focus (clavier ouvert), on retire la barre et CALOR */
      'body.cmx-typing .cmx-bar,body.cmx-typing #chatBubble{display:none!important}' +
    '}';

  function build() {
    if (document.querySelector('.cmx-bar')) return;
    var st = document.createElement('style'); st.id = 'cmx-style'; st.textContent = css; document.head.appendChild(st);
    var bar = document.createElement('nav'); bar.className = 'cmx-bar';
    var quoteHref = onIndex ? '#soumission' : 'index.html#soumission';
    var subHref = onCalc ? '#cv26Lookup' : 'calculateur-subvention.html';
    bar.innerHTML =
      a('tel:+15144447483', 'call', '') + a(subHref, 'sub', 'cmx-main') + a(quoteHref, 'quote', '');
    document.body.appendChild(bar);
    document.body.classList.add('cmx-on'); if (onCalc) document.body.classList.add('cmx-calc');
    label();
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.addEventListener('focusin', function (e) { if (isField(e.target)) document.body.classList.add('cmx-typing'); });
    document.addEventListener('focusout', function (e) { if (isField(e.target)) setTimeout(function () { if (!isField(document.activeElement)) document.body.classList.remove('cmx-typing'); }, 80); });
    bar.addEventListener('click', function (e) {
      var l = e.target.closest('a'); if (!l) return;
      try { if (window.gtag) gtag('event', 'mobile_bar_click', { action: l.getAttribute('data-k') }); } catch (x) {}
    });
  }
  function a(href, k, cls) {
    return '<a href="' + href + '" data-k="' + k + '"' + (cls ? ' class="' + cls + '"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg><span></span></a>';
  }
  // Titre d'onglet du calculateur selon la langue (les autres pages le gèrent déjà).
  function title() { if (onCalc) document.title = lang() === 'en' ? 'Heat pump rebate calculator | Comfortium' : 'Calculateur de subventions thermopompe | Comfortium'; }
  function label() {
    title();
    var bar = document.querySelector('.cmx-bar'); if (!bar) return; var t = L[lang()];
    bar.setAttribute('aria-label', t.aria);
    bar.querySelectorAll('a').forEach(function (x) { x.querySelector('span').textContent = t[x.getAttribute('data-k')]; });
    var c = bar.querySelector('[data-k="call"]'); c.setAttribute('aria-label', t.call + ' : (514) 444-7483');
  }
  function isField(el) { return el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !/^(checkbox|radio|button|submit)$/.test(el.type || ''); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
