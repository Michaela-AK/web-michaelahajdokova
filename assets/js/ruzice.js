// Růžice se při posouvání stránky pomalu natáčí jako kompas.
// Každá stojí rovně ve chvíli, kdy je její sekce uprostřed obrazovky (ta nahoře hned po načtení).
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ruzice = [].slice.call(document.querySelectorAll('.vodoznak'));
  if (!ruzice.length) return;
  var cile = [], cekam = false;
  function spocitej() {
    var vyska = window.innerHeight, posun = window.scrollY;
    cile = ruzice.map(function (r) {
      var s = r.parentElement.getBoundingClientRect();
      return Math.max(0, posun + s.top + s.height / 2 - vyska / 2);
    });
    natoc();
  }
  function natoc() {
    cekam = false;
    var posun = window.scrollY;
    ruzice.forEach(function (r, i) { r.style.rotate = ((posun - cile[i]) * 0.03).toFixed(2) + 'deg'; });
  }
  window.addEventListener('scroll', function () { if (!cekam) { cekam = true; requestAnimationFrame(natoc); } }, { passive: true });
  window.addEventListener('resize', spocitej);
  window.addEventListener('load', spocitej);
  spocitej();
})();
