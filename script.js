const toggleBtn = document.getElementById('toggleSidebar');
const sidebar = document.getElementById('sidebar');
const contenido = document.querySelector('.contenido');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('abierta');
    // Para desplazar el contenido cuando el sidebar está abierto
    if (sidebar.classList.contains('abierta')) {
        contenido.style.marginLeft = '200px';
    } else {
        contenido.style.marginLeft = '0';
    }
});



/** Animacion del Carrusel*/

// script.js
setInterval(() => {
    const carrusel = document.querySelector('.carrusel');
    const scrollMax = carrusel.scrollWidth - carrusel.clientWidth;
    // Si está al final, vuelve al inicio
    if (Math.ceil(carrusel.scrollLeft) >= scrollMax) {
        carrusel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        carrusel.scrollBy({ left: 750, behavior: 'smooth' });
    }
}, 2500);


/** Animacion del Banner*/

 const slides = document.querySelectorAll('.banner-slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 6000);

/** Mostrar mas juegos*/

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.juegos-grid');
  const btn = document.getElementById('toggleMoreGames');
  if (!grid || !btn) return;

  btn.addEventListener('click', () => {
    const expanded = grid.classList.toggle('expanded');
    btn.textContent = expanded ? 'Mostrar menos' : 'Mostrar más';
    if (expanded) {
      // opcional: hacer scroll para ver las nuevas cards
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});





 
