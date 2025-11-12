/** Animacion del Carrusel*/
setInterval(() => {
  const carrusel = document.querySelector('.carrusel');
  if (!carrusel) return;

  const scrollMax = carrusel.scrollWidth - carrusel.clientWidth;
  const paso = 300;

  if (Math.ceil(carrusel.scrollLeft) >= scrollMax) {
    carrusel.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    carrusel.scrollBy({ left: paso, behavior: 'smooth' });
  }
}, 2000);
