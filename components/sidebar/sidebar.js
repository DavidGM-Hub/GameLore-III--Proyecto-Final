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