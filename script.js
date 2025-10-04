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