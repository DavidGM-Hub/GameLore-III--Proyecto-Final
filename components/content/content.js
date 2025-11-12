/** Un solo DOMContentLoaded: Mostrar más, carga dinámica y filtros */
document.addEventListener('DOMContentLoaded', () => {
  // Mostrar / ocultar más cards (implementación robusta)
  const grid = document.querySelector('.juegos-grid');
  const btn = document.getElementById('toggleMoreGames');
  const VISIBLE = 8; // cantidad visible por defecto

  if (grid && btn) {
    const cards = Array.from(grid.querySelectorAll('.game-card'));
    // ocultar extras con clase .hidden
    cards.forEach((card, i) => {
      if (i >= VISIBLE) card.classList.add('hidden');
      else card.classList.remove('hidden');
    });

    btn.addEventListener('click', () => {
      const expanded = grid.classList.toggle('expanded');
      if (expanded) {
        cards.forEach(c => c.classList.remove('hidden'));
        btn.textContent = 'Mostrar menos';
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        cards.forEach((c, i) => {
          if (i >= VISIBLE) c.classList.add('hidden');
        });
        btn.textContent = 'Mostrar más';
      }
    });
  }

  // Cargar juegos desde JSON (si existe contenedor)
  let contenedor = document.querySelector(".contenedor-juegos") || document.querySelector('.juegos-grid');
  if (contenedor) {
    fetch("data/juegos.json")
      .then(res => res.json())
      .then(juegos => {
        // Si el contenedor es la grid principal, crear .game-card con data-genre y card-title
        juegos.forEach(juego => {
          const el = document.createElement('article');
          el.className = contenedor.classList.contains('juegos-grid') ? 'game-card' : 'card';
          if (juego.genero) el.dataset.genre = juego.genero.toLowerCase();
          el.innerHTML = `
            <img class="card-cover" src="${juego.imagen}" alt="${juego.titulo}">
            <h3 class="card-title">${juego.titulo}</h3>
            <p class="card-price">${juego.precio || ''}</p>
          `;
          // click a detalle
          el.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const slug = (juego.slug || juego.id || juego.titulo).toString();
            window.location.href = `details/detalles.html?slug=${encodeURIComponent(slug)}`;
          });
          contenedor.appendChild(el);
        });
      })
      .catch(err => console.error("Error cargando juegos:", err));
  } else {
    console.warn("No se encontró el contenedor de juegos.");
  }
}); 
