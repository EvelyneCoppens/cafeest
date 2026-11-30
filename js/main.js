// PAS AAN: startmoment van het festival (jaar, maand-1, dag, uur). Maand 4 = mei.
var START = new Date(2027, 4, 14, 19, 0);

// Menu op smartphone
var btn = document.querySelector('.menu-btn');
var menu = document.getElementById('menu');
btn.addEventListener('click', function () {
  var open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
});

// Aftellen
var cd = document.getElementById('countdown');
function tick() {
  var ms = START - new Date();
  if (ms <= 0) { cd.textContent = 'Cafeest is bezig!'; return; }
  var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  cd.textContent = 'Nog ' + d + ' dagen, ' + h + ' uur en ' + m + ' minuten';
}
tick(); setInterval(tick, 60000);

document.getElementById('year').textContent = new Date().getFullYear();


