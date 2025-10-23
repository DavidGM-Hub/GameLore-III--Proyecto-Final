document.addEventListener('DOMContentLoaded', () => {
    // ==============================================
    // A. LÓGICA DEL CARRUSEL AUTOMÁTICO Y MANUAL
    // ==============================================
    const carouselItems = document.querySelectorAll('.carousel-item');
    const thumbnails = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;
    const intervalTime = 3500; // Cambia la imagen cada 5 segundos
    let autoSlideInterval;

    function showSlide(index) {
        // 1. Oculta todas las diapositivas y remueve la clase 'active'
        carouselItems.forEach(item => item.classList.remove('active'));
        thumbnails.forEach(thumb => thumb.classList.remove('active'));

        // 2. Muestra la diapositiva y miniatura actual
        carouselItems[index].classList.add('active');
        thumbnails[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % carouselItems.length;
        showSlide(currentIndex);
    }

    function startAutoSlide() {
        // Borra cualquier intervalo existente para evitar duplicados
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
        autoSlideInterval = setInterval(nextSlide, intervalTime);
    }

    // Manejar clics en las miniaturas (interacción manual)
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            showSlide(index);
            // Reinicia el contador automático después de la interacción manual
            startAutoSlide();
        });
    });

    // Inicia el carrusel al cargar la página
    showSlide(0);
    startAutoSlide();


    // ==============================================
    // B. LÓGICA DE INTERACTIVIDAD DE RESEÑAS
    // ==============================================

    // 1. Manejo de los filtros (Más Útiles/Más Recientes)
    const filters = document.querySelectorAll('.review-filters .filter');

    filters.forEach(filter => {
        filter.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            
            console.log(`Filtrando reseñas por: ${filter.textContent.trim()}`);
            // alert(`Simulando filtro por: ${filter.textContent.trim()}.`);
        });
    });

    // 2. Botón para Escribir Reseña
    const writeReviewButton = document.querySelector('.btn-review-write');
    
    writeReviewButton.addEventListener('click', (event) => {
        event.preventDefault();
        alert('¡Abriendo el formulario de reseña! El cliente podrá calificar (estrellas) y escribir su comentario aquí.');
    });

    // 3. Simulación de Interacción en botones Útil/No Útil
    const utilityButtons = document.querySelectorAll('.btn-utility');
    
    utilityButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Animación visual al hacer clic
            button.style.backgroundColor = 'var(--color-accent-orange)';
            button.style.color = 'var(--color-bg-dark)';
            
            setTimeout(() => {
                button.style.backgroundColor = '#333';
                button.style.color = 'var(--color-text-light)';
            }, 300);

            console.log(`Voto registrado como: ${button.textContent}`);
        });
    });

    // 4. Efecto dinámico en el puntaje al pasar el ratón
    const scoreCount = document.querySelector('.score-count');
    if (scoreCount) {
        scoreCount.addEventListener('mouseenter', () => {
            scoreCount.style.transform = 'scale(1.1)';
            scoreCount.style.textShadow = '0 0 25px rgba(255, 102, 0, 1)';
        });
        scoreCount.addEventListener('mouseleave', () => {
            scoreCount.style.transform = 'scale(1.0)';
            scoreCount.style.textShadow = '0 0 15px rgba(255, 102, 0, 0.6)';
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
        const stars = document.querySelectorAll('.star-icon');
        const ratingText = document.querySelector('.rating-text');
        const btnSubmit = document.querySelector('.btn-submit-review');
        const reviewTextarea = document.getElementById('review-text');
        let currentRating = 0;

        // Función para actualizar el texto de la calificación
        function updateRatingText(rating) {
            let text = '';
            if (rating === 0) {
                text = '(Selecciona una calificación)';
            } else if (rating === 1) {
                text = '(1.0 - Muy Negativa)';
            } else if (rating === 2) {
                text = '(2.0 - Negativa)';
            } else if (rating === 3) {
                text = '(3.0 - Mixta)';
            } else if (rating === 4) {
                text = '(4.0 - Positiva)';
            } else if (rating === 5) {
                text = '(5.0 - Muy Positiva)';
            }
            ratingText.textContent = text;
        }

        // Función para pintar las estrellas
        function paintStars(ratingValue, className) {
            stars.forEach((star, index) => {
                star.classList.remove('hovered', 'active');
                if (index < ratingValue) {
                    star.classList.add(className);
                }
            });
        }

        // 1. Manejo del HOVER (Previsualización)
        stars.forEach(star => {
            star.addEventListener('mouseover', function() {
                const ratingValue = parseInt(this.getAttribute('data-rating'));
                paintStars(ratingValue, 'hovered');
                updateRatingText(ratingValue);
            });

            star.addEventListener('mouseout', function() {
                // Elimina el estilo de hover cuando el ratón sale
                stars.forEach(s => s.classList.remove('hovered'));
                // Restaura el texto y la pintura al valor seleccionado (currentRating)
                paintStars(currentRating, 'active');
                updateRatingText(currentRating);
            });

            // 2. Manejo del CLICK (Selección definitiva)
            star.addEventListener('click', function() {
                currentRating = parseInt(this.getAttribute('data-rating'));
                paintStars(currentRating, 'active');
                updateRatingText(currentRating);
                
                // Actualizar el estado de la casilla "Recomiendo" según la calificación
                const recommendCheckbox = document.getElementById('recommend-checkbox');
                recommendCheckbox.checked = currentRating >= 3; 
            });
        });

        // Inicializar el sistema al cargar
        updateRatingText(currentRating);
        
        // 3. Manejo del ENVÍO DEL FORMULARIO
        btnSubmit.addEventListener('click', () => {
            const reviewContent = reviewTextarea.value.trim();
            const isRecommended = document.getElementById('recommend-checkbox').checked;

            if (currentRating === 0) {
                alert('¡Bro! Debes seleccionar una calificación con las estrellas antes de enviar.');
                return;
            }
            
            if (reviewContent.length < 50) {
                alert('¡Tu reseña es muy corta! Debe tener al menos 50 caracteres.');
                return;
            }

            // Simulación de envío exitoso
            console.log('Reseña Enviada:');
            console.log(`Calificación: ${currentRating} estrellas`);
            console.log(`Recomendación: ${isRecommended ? 'Sí' : 'No'}`);
            console.log(`Contenido: "${reviewContent}"`);
            
            alert('¡Reseña enviada con éxito! (En una implementación real, esto se enviaría a un servidor).');
            
            // Limpiar el formulario después del envío (simulado)
            reviewTextarea.value = '';
            currentRating = 0;
            paintStars(currentRating, 'active');
            updateRatingText(currentRating);
            document.getElementById('recommend-checkbox').checked = true; // Por defecto
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebar = document.getElementById('sidebar');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');

    function toggleSidebar() {
        sidebar.classList.toggle('visible');
    }

    hamburgerBtn.addEventListener('click', toggleSidebar);
    sidebarCloseBtn.addEventListener('click', toggleSidebar);
});
