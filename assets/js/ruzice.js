// Růžice se při posouvání stránky pomalu natáčí jako kompas.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var koren = document.documentElement, cekam = false;
  function natoc() { cekam = false; koren.style.setProperty('--natoceni', (window.scrollY * 0.03).toFixed(2) + 'deg'); }
  window.addEventListener('scroll', function () { if (!cekam) { cekam = true; requestAnimationFrame(natoc); } }, { passive: true });
  natoc();
})();
