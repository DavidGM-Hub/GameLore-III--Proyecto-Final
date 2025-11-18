// ...existing code...
const toggleBtn = document.getElementById('toggleSidebar');
const sidebar = document.getElementById('sidebar');
const contenido = document.querySelector('.contenido');

document.addEventListener('DOMContentLoaded', () => {

  const toggleButton = document.getElementById('menu-toggle-btn');
  const sidebar = document.getElementById('sidebar');
  // Ya no necesitamos seleccionar 'const body = document.body;'

  if (toggleButton && sidebar) {
    toggleButton.addEventListener('click', () => {

      // 🔑 CLAVE: Solo alterna la clase 'active' en el sidebar (para deslizarlo)
      sidebar.classList.toggle('active');

      // ELIMINA: body.classList.toggle('sidebar-open');
    });
  }
});


/** Animacion del Banner*/
const slides = document.querySelectorAll('.banner-slide') || [];
let index = 0;
if (slides.length) {
  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 6000);
}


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
  }

  // Función para obtener título desde distintas estructuras
  function getCardTitle(card) {
    return (card.querySelector('.card-title')?.textContent ||
      card.querySelector('h3')?.textContent ||
      card.querySelector('img')?.alt ||
      '').toLowerCase();
  }

  // Barra de búsqueda y filtros
  const searchInput = document.querySelector('.search-box input') || document.getElementById('searchGame');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cardsSelector = () => Array.from(document.querySelectorAll('.game-card, .card'));

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const search = e.target.value.toLowerCase().trim();
      cardsSelector().forEach(card => {
        const title = getCardTitle(card);
        const genre = (card.dataset.genre || '').toLowerCase();
        const match = title.includes(search) || genre.includes(search);
        card.style.display = match ? 'flex' : 'none';
      });
    });
  }

  if (filterBtns.length) {
    filterBtns.forEach(btnFilter => {
      btnFilter.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btnFilter.classList.add('active');
        const genre = btnFilter.dataset.genre;
        cardsSelector().forEach(card => {
          if (genre === 'todos') {
            card.style.display = 'flex';
            return;
          }
          const cardGenre = (card.dataset.genre || '').toLowerCase();
          card.style.display = (cardGenre === genre) ? 'flex' : 'none';
        });
      });
    });
  }

  // Botones del carrusel (si los hay)
  const leftBtn = document.querySelector('.carrusel-btn.left');
  const rightBtn = document.querySelector('.carrusel-btn.right');
  const carrusel = document.querySelector('.carrusel');
  if (carrusel && leftBtn && rightBtn) {
    const step = 320;
    leftBtn.addEventListener('click', () => carrusel.scrollBy({ left: -step, behavior: 'smooth' }));
    rightBtn.addEventListener('click', () => carrusel.scrollBy({ left: step, behavior: 'smooth' }));
  }
});
// ...existing code...





/**FAVORITOS SECCIONES */

// selecciono grid principal y contenedor de favoritos
const gridMain = document.querySelector('.juegos-grid');
const favoritosGrid = document.getElementById('favoritos-container') || document.querySelector('.favoritos-grid');
const favCountEl = document.getElementById('fav-count');

if (gridMain && favoritosGrid) {
  const FAV_KEY = 'favoritos_v1';
  let favoritos = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');

  const getCardData = (card) => {
    const title = (card.querySelector('.card-title')?.textContent || '').trim();
    const img = (card.querySelector('.card-media img, .card-cover')?.src || '').trim();
    const genre = (card.dataset.genre || '').trim();
    const id = (card.dataset.slug || title).toString().trim();
    return { id, title, img, genre };
  };

  const save = () => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favoritos));
    renderFavorites();
    refreshHearts();
    updateHeaderCount();
  };

  const isFavorited = (id) => favoritos.some(f => f.id === id);

  const addFavorite = (card) => {
    const data = getCardData(card);
    if (!data.id || isFavorited(data.id)) return;
    favoritos.push(data);
    save();
  };

  const removeFavorite = (id) => {
    favoritos = favoritos.filter(f => f.id !== id);
    save();
  };

  const toggleFavorite = (card) => {
    const { id } = getCardData(card);
    if (!id) return;
    if (isFavorited(id)) removeFavorite(id);
    else addFavorite(card);
  };

  function updateHeaderCount() {
    if (favCountEl) favCountEl.textContent = favoritos.length.toString();
  }

  function renderFavorites() {
    favoritosGrid.innerHTML = '';
    if (!favoritos.length) {
      // opcional: mensaje cuando está vacío (si existe)
      const empty = document.getElementById('favorites-empty');
      if (empty) empty.style.display = 'block';
      updateHeaderCount();
      return;
    }
    const empty = document.getElementById('favorites-empty');
    if (empty) empty.style.display = 'none';

    favoritos.forEach(f => {
      const el = document.createElement('article');
      el.className = 'game-card';
      el.dataset.slug = f.id;
      if (f.genre) el.dataset.genre = f.genre;
      el.innerHTML = `
        <div class="card-media"><img src="${f.img || 'imgcards/placeholder.png'}" alt="${f.title}"></div>
        <div class="card-overlay">
          <div class="overlay-top">
            <span class="platform"></span>
            <span class="heart favorited"><i class="fa-solid fa-heart"></i></span>
          </div>
          <h3 class="card-title">${f.title}</h3>
          <div class="card-meta"><span class="price"></span></div>
          <div class="genre-pill">${f.genre || ''}</div>
        </div>
      `;
      // eliminar favorito desde la sección Favoritos
      el.querySelector('.heart')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        removeFavorite(f.id);
      });
      el.style.display = 'flex';
      favoritosGrid.appendChild(el);
    });
    updateHeaderCount();
  }

  function refreshHearts() {
    gridMain.querySelectorAll('.game-card').forEach(card => {
      const heart = card.querySelector('.heart');
      if (!heart) return;
      const id = (card.dataset.slug || (card.querySelector('.card-title')?.textContent || '').trim());
      if (isFavorited(id)) {
        heart.classList.add('favorited');
        heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
      } else {
        heart.classList.remove('favorited');
        heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
      }
    });
  }

  // Delegación: clic en corazón dentro del grid principal
  gridMain.addEventListener('click', (e) => {
    const heart = e.target.closest('.heart');
    if (!heart) return;
    e.stopPropagation();
    const card = e.target.closest('.game-card');
    if (!card) return;
    toggleFavorite(card);
  });

  // Asegurar corazones existentes (si no hay .heart, crear)
  gridMain.querySelectorAll('.game-card').forEach(card => {
    const overlay = card.querySelector('.card-overlay');
    if (overlay && !overlay.querySelector('.overlay-top')) {
      const top = document.createElement('div');
      top.className = 'overlay-top';
      top.innerHTML = `<span class="platform"></span><span class="heart"><i class="fa-regular fa-heart"></i></span>`;
      overlay.insertBefore(top, overlay.firstChild);
    }
  });

  // init
  renderFavorites();
  refreshHearts();
  updateHeaderCount();
}