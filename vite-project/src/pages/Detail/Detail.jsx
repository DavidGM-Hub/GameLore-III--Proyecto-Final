import React, { useState, useEffect } from "react";
import "./Detail.css";
import { useParams } from "react-router-dom";

const Detail = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const { id } = useParams();

  console.log("id :>> ", id);

  const slides = [
    {
      img: "/imgcards/Call of Duty Black Ops 7.jpg",
      alt: "Call Of Duty Black Ops 7 Slide 1",
    },
    {
      img: "/imgcards/Black Ops 7/Blacp ops 7.webp",
      alt: "Call Of Duty Black Ops 7 Slide 2",
    },
    {
      img: "/imgcards/Black Ops 7/Robots.webp",
      alt: "Call Of Duty Black Ops 7 Slide 3",
    },
  ];

  const reviews = [
    {
      user: "Jugador Épico 01",
      stars: 4,
      text: '"El mejor MMORPG que he jugado en años. El sistema de combate es fluido y la historia te atrapa desde el inicio. ¡Recomendado!"',
    },
    {
      user: "Anónimo_Gamer",
      stars: 5,
      text: '"Gráficos hermosos y una personalización increíble. Es free-to-play, pero la calidad es de un juego AAA. Un 10/10."',
    },
    {
      user: "LoreMaster",
      stars: 3,
      text: '"Buen juego, pero necesita optimización en zonas de mucha gente. Aun así, un sólido RPG para pasar el rato."',
    },
  ];

  const renderDots = () => {
    return (
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => handleDotClick(index)} // Agregamos el handler del click
          ></span>
        ))}
      </div>
    );
  };

  const nextSlide = () => {
    // Avanza al siguiente slide, y si es el último, vuelve al inicio (0)
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const handleDotClick = (index) => {
    // Permite al usuario saltar directamente a un slide
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleStarClick = (value) => {
    setRating(value);
    setHoverRating(0);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    console.log("Reseña enviada con calificación:", rating);
  };

  return (
    <>
      {/* 🧭 Navbar */}
      <header className="navbar">
        <button className="menu-toggle" id="menu-toggle-btn">
          <i className="fas fa-bars"></i>
        </button>
        <div className="logo">
          <a href="#">
            <span>Game</span>
            <span className="orange">Lore</span>
          </a>
        </div>
        <nav className="nav-links">
          <a href="#">Inicio</a>
          <a href="#">Catálogo</a>
          <a href="#" id="favoritos-btn">
            <i className="fas fa-heart"></i> Favoritos
            <span id="fav-count" className="fav-count">
              0
            </span>
          </a>
          <a href="#">Soporte</a>
        </nav>
      </header>

      {/* 📂 Sidebar */}
      <aside className="sidebar" id="sidebar">
        <h2>Menu</h2>
        <a href="#">
          <i className="fas fa-meteor"></i> Acción
        </a>
        <a href="#" className="active">
          <i className="fas fa-scroll"></i> RPG
        </a>
        <a href="#">
          <i className="fas fa-chess-knight"></i> Estrategia
        </a>
        <a href="#">
          <i className="fas fa-ghost"></i> Terror
        </a>
        <a href="#">
          <i className="fas fa-futbol"></i> Deportes
        </a>
        <a href="#">
          <i className="fas fa-globe"></i> MMO
        </a>
      </aside>

      {/*  Contenido principal */}
      <main className="game-page-container">
        {/* Encabezado del juego */}
        <section className="game-header">
          <div className="game-banner-container">
            {/* Carrusel */}
            <div className="carousel-container">
              <div className="carousel-slides">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`carousel-item ${
                      index === currentSlide ? "active" : ""
                    }`}
                  >
                    <img src={slide.img} alt={slide.alt} />
                    <div className="carousel-caption">
                      <h1>Call Of Duty Black Ops 7</h1>
                    </div>
                  </div>
                ))}
              </div>
              {renderDots()}
            </div>

            {/* Descripción y acciones */}
            <div className="game-summary-actions">
              <div className="game-description">
                <p className="game-description_p">
                  Call of Duty: Black Ops 7 se centra en el año 2035, donde el
                  mundo está al borde del caos tras los eventos de Black Ops II
                  y Black Ops 6. El regreso de Raúl Menéndez como líder de
                  Cordis Die, utilizando el miedo como arma, fuerza a David
                  Mason ("Section") y a su equipo del JSOC a investigar en la
                  ciudad de Avalon. Allí descubren un arma capaz de transformar
                  el terror en una herramienta de guerra que podría
                  desestabilizar el orden mundial y poner fin a la guerra.
                  Cuenta con un modo multijugador online y un modo de juego
                  Zombies.
                </p>
              </div>

              <div className="game-actions">
                <span className="price-tag">
                  COL$ 339.900 <i className="fas fa-tag"></i>
                </span>
                <button className="btn-primary">
                  <i className="fas fa-download"></i> Descargar Ahora
                </button>
                <button className="btn-secondary">
                  <i className="fas fa-heart"></i> Añadir a Favoritos
                </button>
                <a
                  href="https://www.youtube.com/watch?v=aC9woIhDHpk"
                  className="btn-secondary"
                  role="button"
                >
                  <i className="fas fa-video"></i> Ver Tráiler
                </a>
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* Calificaciones y Reseñas */}
        <section className="ratings-reviews">
          <h2>Calificaciones y Reseñas</h2>

          <div className="rating-summary">
            <div className="score-box">
              <span className="numeric-rating">4.3</span> / 5
            </div>
            <div className="star-rating big-stars">
              <i className="fas fa-star filled"></i>
              <i className="fas fa-star filled"></i>
              <i className="fas fa-star filled"></i>
              <i className="fas fa-star filled"></i>
              <i className="fas fa-star-half-alt filled"></i>
            </div>
            <p>Basado en miles de valoraciones en el ecosistema GameLore.</p>
          </div>

          <div className="game-tags">
            <div className="tag-item">Acción</div>
            <div className="tag-item">Shooter</div>
            <div className="tag-item">Multijugador</div>
            <div className="tag-item">Zombies</div>
          </div>

          <div className="add-review-container">
            <h3>Escribe tu Reseña</h3>
            <form className="review-form" onSubmit={handleSubmitReview}>
              <div className="star-input" id="star-input">
                {[1, 2, 3, 4, 5].map((value) => {
                  const isFilled = rating >= value || hoverRating >= value;
                  return (
                    <i
                      key={value}
                      className={`${isFilled ? "fas" : "far"} fa-star ${
                        isFilled ? "filled" : ""
                      }`}
                      onClick={() => handleStarClick(value)}
                      onMouseEnter={() => setHoverRating(value)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{ cursor: "pointer" }}
                    ></i>
                  );
                })}
              </div>
              <textarea
                placeholder="¿Qué te pareció Call of Duty Black Ops 7? Sé detallado (máx. 500 caracteres)..."
                maxLength="500"
              ></textarea>
              <button type="submit" className="btn-primary">
                Enviar Reseña
              </button>
            </form>
          </div>

          <div className="Reviews__List">
            <h3
              style={{
                marginTop: "80px",
                fontSize: "38px",
                paddingBottom: "40px",
              }}
            >
              Reseñas Destacadas de la Comunidad
            </h3>

            <div className="reviews-list">
              {reviews.map((review, index) => (
                <article key={index} className="review-card">
                  <div className="review-header">
                    <span className="user-name">{review.user}</span>
                    <div className="review-stars">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`fas fa-star ${
                            i < review.stars ? "filled" : ""
                          }`}
                        ></i>
                      ))}
                    </div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* 💻 Requisitos del sistema */}
        <section className="system-requirements">
          <h2>Requisitos del Sistema (Windows)</h2>

          <div className="requirements-grid">
            <div className="req-column minimum">
              <h3>
                <i className="fas fa-cogs orange"></i> Mínimos
              </h3>
              <div className="req-item-list">
                <div className="req-item">
                  <i className="fas fa-desktop"></i>
                  <strong>OS:</strong> Windows 10 64-bit
                </div>
                <div className="req-item">
                  <i className="fas fa-microchip"></i>
                  <strong>CPU:</strong> Intel Core i5-6600 o AMD Ryzen 5 1400
                </div>
                <div className="req-item">
                  <i className="fas fa-memory"></i>
                  <strong>Memoria:</strong> 8 GB de RAM
                </div>
                <div className="req-item">
                  <i className="fas fa-sd-card"></i>
                  <strong>GPU:</strong> NVIDIA GeForce GTX 970 / GTX 1060
                </div>
                <div className="req-item">
                  <i className="fas fa-hdd"></i>
                  <strong>Almacenamiento:</strong> SSD con 60 GB libres
                </div>
                <div className="req-item">
                  <i className="fas fa-code"></i>
                  <strong>DirectX:</strong> Versión 12
                </div>
                <div className="req-item">
                  <i className="fas fa-shield-alt"></i>
                  <strong>Seguridad:</strong> TPM 2.0 y Arranque Seguro
                </div>
              </div>
            </div>

            <div className="req-column recommended">
              <h3>
                <i className="fas fa-rocket orange"></i> Recomendados
              </h3>
              <div className="req-item-list">
                <div className="req-item">
                  <i className="fas fa-desktop"></i>
                  <strong>OS:</strong> Windows 10 64-bit (última actualización)
                </div>
                <div className="req-item">
                  <i className="fas fa-microchip"></i>
                  <strong>CPU:</strong> Intel Core i7-6700K o AMD Ryzen 5 1600X
                </div>
                <div className="req-item">
                  <i className="fas fa-memory"></i>
                  <strong>Memoria:</strong> 12 GB de RAM
                </div>
                <div className="req-item">
                  <i className="fas fa-sd-card"></i>
                  <strong>GPU:</strong> NVIDIA GeForce RTX 3060
                </div>
                <div className="req-item">
                  <i className="fas fa-hdd"></i>
                  <strong>Almacenamiento:</strong> SSD con 60 GB libres
                </div>
                <div className="req-item">
                  <i className="fas fa-code"></i>
                  <strong>DirectX:</strong> Versión 12
                </div>
                <div className="req-item">
                  <i className="fas fa-network-wired"></i>
                  <strong>Red:</strong> Conexión de banda ancha
                </div>
              </div>
            </div>
          </div>

          <div className="language-info">
            <p>
              <strong>Audio:</strong> English | <strong>Texto:</strong> Español
            </p>
          </div>
        </section>
      </main>

      {/* ⚓ Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h2>
              Game<span className="orange">Lore</span>
            </h2>
            <p>
              Tu portal de información y reseñas de videojuegos. Jugando en
              serio desde 2023.
            </p>
          </div>

          <div className="footer-section links">
            <h3>Enlaces Rápidos</h3>
            <a href="#">Sobre Nosotros</a>
            <a href="#">Términos de Servicio</a>
            <a href="#">Política de Privacidad</a>
          </div>

          <div className="footer-section social">
            <h3>Síguenos</h3>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2025 GameLore | Todos los derechos reservados.
        </div>
      </footer>
    </>
  );
};

export default Detail;
