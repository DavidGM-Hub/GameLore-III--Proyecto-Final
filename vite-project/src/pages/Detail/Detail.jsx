import React, { useState, useEffect } from "react";
import "./Detail.css";
import { useParams } from "react-router-dom";
import gamesData from "../../jsons/games.json";

const Detail = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [game, setGame] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    const foundGame = gamesData.find(game => game.id === parseInt(id));
    setGame(foundGame);
  }, [id]);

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
    if (!game) return null;
    
    return (
      <div className="carousel-dots">
        {game.carouselImages.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>
    );
  };

  const nextSlide = () => {
    if (!game) return;
    setCurrentSlide((prevSlide) => (prevSlide + 1) % game.carouselImages.length);
  };

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!game) return;
    
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [game]);

  const handleStarClick = (value) => {
    setRating(value);
    setHoverRating(0);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    console.log("Reseña enviada con calificación:", rating);
  };

  // Si no se encuentra el juego, mostrar mensaje
  if (!game) {
    return (
      <div className="game-not-found">
        <h2>Juego no encontrado</h2>
        <p>El juego que buscas no existe en nuestro catálogo.</p>
      </div>
    );
  }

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
                {game.carouselImages.map((slide, index) => (
                  <div
                    key={index}
                    className={`carousel-item ${
                      index === currentSlide ? "active" : ""
                    }`}
                  >
                    <img src={slide} alt={`${game.title} Slide ${index + 1}`} />
                    <div className="carousel-caption">
                      <h1>{game.title}</h1>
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
                  {game.synopsis}
                </p>
              </div>

              <div className="game-actions">
                <span className="price-tag">
                  {game.price} <i className="fas fa-tag"></i>
                </span>
                <button className="btn-primary">
                  <i className="fas fa-download"></i> Descargar Ahora
                </button>
                <button className="btn-secondary">
                  <i className="fas fa-heart"></i> Añadir a Favoritos
                </button>
                <a
                  href={game.trailerUrl}
                  className="btn-secondary"
                  role="button"
                  target="_blank"
                  rel="noopener noreferrer"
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
              <span className="numeric-rating">{game.rating}</span> / 5
            </div>
            <div className="star-rating big-stars">
              {[...Array(5)].map((_, i) => {
                const ratingValue = parseFloat(game.rating);
                const isFilled = i < Math.floor(ratingValue);
                const isHalf = i === Math.floor(ratingValue) && ratingValue % 1 >= 0.5;
                
                return (
                  <i
                    key={i}
                    className={`${
                      isHalf ? "fas fa-star-half-alt" : 
                      isFilled ? "fas fa-star" : "far fa-star"
                    } filled`}
                  ></i>
                );
              })}
            </div>
            <p>Basado en miles de valoraciones en el ecosistema GameLore.</p>
          </div>

          <div className="game-tags">
            {game.tags.map((tag, index) => (
              <div key={index} className="tag-item">{tag}</div>
            ))}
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
                placeholder={`¿Qué te pareció ${game.title}? Sé detallado (máx. 500 caracteres)...`}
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