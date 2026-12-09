// Tečkovaná trasa u kroků spolupráce: kreslí se při posouvání stránky.
(function () {
  var kroky = document.querySelector('.kroky');
  if (!kroky || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  kroky.classList.add('trasa-ziva');
  var cekam = false;
  function prekresli() {
    cekam = false;
    var r = kroky.getBoundingClientRect();
    var vyska = window.innerHeight;
    var postup = (vyska * 0.7 - r.top) / r.height;
    postup = Math.max(0, Math.min(1, postup));
    kroky.style.setProperty('--trasa', postup.toFixed(3));
  }
  function naPosun() { if (!cekam) { cekam = true; requestAnimationFrame(prekresli); } }
  window.addEventListener('scroll', naPosun, { passive: true });
  window.addEventListener('resize', naPosun);
  prekresli();
})();
