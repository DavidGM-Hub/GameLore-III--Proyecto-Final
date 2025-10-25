/*
===================================================
=== SCRIPT UNIFICADO (MENÚ + ESTRELLAS + CARRUSEL) ===
===================================================
*/

// Envolvemos todo en DOMContentLoaded.
// Esto asegura que el script se ejecuta solo cuando el HTML está listo.
document.addEventListener("DOMContentLoaded", function () {

    // --- 1. Funcionalidad del Menú Hamburguesa ---
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    // Comprobamos que ambos elementos existan antes de añadir el evento
    if (menuToggle && sidebar) {
        menuToggle.onclick = function () {
            sidebar.classList.toggle('active');

            // Usamos 'this' para referirnos al elemento clickeado (menu-toggle)
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        };
    }

    // --- 2. Funcionalidad de Puntuación con Estrellas ---
    const starInput = document.getElementById('star-input');

    // Comprobamos que el contenedor de estrellas exista
    if (starInput) {
        const stars = starInput.querySelectorAll('i');

        stars.forEach(star => {
            // Evento para 'clickear' y fijar la puntuación
            star.addEventListener('click', function () {
                const value = parseInt(this.getAttribute('data-value'));

                // Primero, reseteamos todas las estrellas a 'vacías'
                stars.forEach(s => {
                    s.classList.remove('fas', 'orange'); // Quitamos las clases de 'llena'
                    s.classList.add('far');
                });

                // Luego, llenamos las estrellas hasta el valor seleccionado
                for (let i = 0; i < value; i++) {
                    stars[i].classList.remove('far');
                    stars[i].classList.add('fas', 'orange'); // 'orange' es la clase que pusiste
                }

                console.log(`Puntuación seleccionada: ${value} estrellas`);
            });

            // Evento para el 'hover' (vista previa)
            star.addEventListener('mouseover', function () {
                const value = parseInt(this.getAttribute('data-value'));
                stars.forEach((s, index) => {
                    // Aplicamos un color temporal (inline style)
                    s.style.color = index < value ? 'var(--color-hover)' : '#444';
                });
            });

            // Evento para 'quitar el ratón'
            star.addEventListener('mouseout', function () {
                // Limpiamos el color 'inline style' de todas las estrellas
                // Esto hace que las estrellas vuelvan a tomar el color de sus clases ('orange' o el default)
                stars.forEach(s => s.style.color = '');
            });
        });
    }

    // --- 3. Carrusel automático con efecto Fade (Versión Completa) ---
    const slides = document.querySelectorAll(".carousel-item");
    const dotsContainer = document.querySelector(".carousel-dots");
    const prevButton = document.querySelector(".carousel-control.prev");
    const nextButton = document.querySelector(".carousel-control.next");

    // Comprobamos que existan slides y un contenedor de puntos
    if (slides.length > 0 && dotsContainer) {

        let currentSlide = 0;
        let autoPlayInterval;
        let dots = []; // Array para guardar los dots

        // --- 3.1. Función principal para mostrar un slide ---
        function showSlide(index) {
            // Quitamos 'active' de todos
            slides.forEach(slide => slide.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));

            // Actualizamos el índice global
            currentSlide = index;

            // Añadimos 'active' solo al slide y dot actual
            slides[index].classList.add("active");
            dots[index].classList.add("active");
        }

        // --- 3.2. Función para ir al siguiente slide ---
        function nextSlide() {
            let newIndex = (currentSlide + 1) % slides.length;
            showSlide(newIndex);
        }

        // --- 3.3. Función para ir al slide anterior ---
        function prevSlide() {
            let newIndex = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(newIndex);
        }

        // --- 3.4. Función para (re)iniciar el autoplay ---
        function startAutoPlay() {
            // Limpiamos el intervalo anterior para evitar duplicados
            clearInterval(autoPlayInterval);
            // Creamos uno nuevo (5000ms = 5 segundos)
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        // --- 3.5. Creación dinámica de los "Dots" ---
        dotsContainer.innerHTML = ""; // Limpiamos dots existentes

        slides.forEach((slide, index) => {
            const dot = document.createElement("span");
            dot.classList.add("dot");

            dot.addEventListener("click", () => {
                showSlide(index);
                startAutoPlay(); // IMPORTANTE: Reiniciamos el timer al hacer click
            });

            dotsContainer.appendChild(dot);
            dots.push(dot); // Guardamos el dot en nuestro array
        });

        // --- 3.6. Event Listeners para las flechas ---
        if (prevButton && nextButton) {
            prevButton.addEventListener("click", () => {
                prevSlide();
                startAutoPlay(); // Reiniciamos el timer
            });

            nextButton.addEventListener("click", () => {
                nextSlide();
                startAutoPlay(); // Reiniciamos el timer
            });
        }

        // --- 3.7. Inicio del Carrusel ---
        showSlide(0); // Mostramos el primer slide al cargar
        startAutoPlay(); // Iniciamos el autoplay
    }

}); // Fin de DOMContentLoaded