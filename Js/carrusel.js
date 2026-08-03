// carrusel.js
document.addEventListener('DOMContentLoaded', function () {
  const track = document.getElementById('carrusel-track');
  if (!track) return; // evita error en páginas sin carrusel

  const btnPrev = document.getElementById('carrusel-prev');
  const btnNext = document.getElementById('carrusel-next');
  const dots = document.querySelectorAll('.dot');
  const total = track.children.length; // 👈 dinámico, ya no fijo en 4
  let current = 0;
  let timer = null;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function (d) { d.classList.remove('active'); });
    dots[current].classList.add('active');
  }

  function startAuto() {
    timer = setInterval(function () { goTo(current + 1); }, 5000);
  }

  function resetAuto() {
    clearInterval(timer);
    startAuto();
  }

  btnPrev.addEventListener('click', function (e) {
    e.stopPropagation();
    goTo(current - 1);
    resetAuto();
  });

  btnNext.addEventListener('click', function (e) {
    e.stopPropagation();
    goTo(current + 1);
    resetAuto();
  });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function (e) {
      e.stopPropagation();
      goTo(Number(dot.dataset.index));
      resetAuto();
    });
  });

  const carrusel = track.parentElement;
  carrusel.addEventListener('mouseenter', function () { clearInterval(timer); });
  carrusel.addEventListener('mouseleave', startAuto);

  startAuto();
});