// Mobile menu: adds a menu button and drop-down panel to the site nav on small screens.
(function () {
  function init() {
    var nav = document.querySelector('nav.site');
    if (!nav || nav.querySelector('.nav-toggle')) return;
    var right = nav.querySelector('.nav-right');
    if (!right) return;

    var css = document.createElement('style');
    css.textContent =
      '.nav-toggle{display:none;width:42px;height:42px;border:1px solid rgba(90,47,58,.35);border-radius:999px;background:transparent;cursor:pointer;align-items:center;justify-content:center;flex-direction:column;gap:5px;padding:0;margin-left:10px}' +
      '.nav-toggle span{display:block;width:18px;height:1.5px;background:#5A2F3A;transition:transform .25s,opacity .25s}' +
      '.nav-toggle[aria-expanded="true"] span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}' +
      '.nav-toggle[aria-expanded="true"] span:nth-child(2){opacity:0}' +
      '.nav-toggle[aria-expanded="true"] span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}' +
      '.nav-panel{display:none}' +
      '@media(max-width:1080px){' +
        '.nav-toggle{display:inline-flex}' +
        'nav.site .nav-right{gap:0}' +
        '.nav-panel.open{display:block;position:absolute;top:100%;left:0;right:0;background:#F8F2EC;border-bottom:1px solid rgba(90,47,58,.18);box-shadow:0 24px 40px -24px rgba(61,31,39,.35);padding:8px 20px 20px}' +
        '.nav-panel a{display:block;padding:15px 4px;font-family:"DM Sans",sans-serif;font-size:17px;color:#1F1A1B;text-decoration:none;border-bottom:1px solid rgba(90,47,58,.1)}' +
        '.nav-panel a:last-child{border-bottom:0;margin-top:14px;text-align:center;background:#5A2F3A;color:#F8F2EC;border-radius:999px;font-weight:500}' +
      '}';
    document.head.appendChild(css);

    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'nav-panel');
    btn.innerHTML = '<span></span><span></span><span></span>';
    right.appendChild(btn);

    var panel = document.createElement('div');
    panel.className = 'nav-panel';
    panel.id = 'nav-panel';
    var links = nav.querySelectorAll('.nav-left a.nav-link, .nav-right a.nav-link, .nav-right a.nav-cta');
    for (var i = 0; i < links.length; i++) {
      var a = document.createElement('a');
      a.href = links[i].getAttribute('href');
      a.textContent = links[i].textContent.replace(/\s+/g, ' ').trim();
      panel.appendChild(a);
    }
    nav.appendChild(panel);

    function close() { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
