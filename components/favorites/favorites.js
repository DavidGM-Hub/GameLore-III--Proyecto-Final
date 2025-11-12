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