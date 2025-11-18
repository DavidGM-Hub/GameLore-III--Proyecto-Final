import React, { useState, useEffect } from "react";
import "./Detail.css";
import { useParams } from "react-router-dom";
import gamesData from "../../jsons/games.json";
// 🆕 IMPORTAR COMPONENTES
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Footer from "../../components/Footer/Footer";
import { useLocalStorage } from "../../hooks/useLocalStorage";

const Detail = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [game, setGame] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  // 🆕 ESTADOS PARA NAVBAR Y SIDEBAR
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);
  const [favoritesIds, setFavoritesIds] = useLocalStorage("favoritesIds", []);

  const { id } = useParams();

  useEffect(() => {
    const foundGame = gamesData.find(game => game.id === parseInt(id));
    setGame(foundGame);
    fetchReviews();
  }, [id]);

  // 🆕 FUNCIÓN PARA EL SIDEBAR
  const toggleSidebar = () => {
    setIsOpenSidebar(!isOpenSidebar);
  };

  // 🆕 FUNCIÓN PARA AÑADIR/QUITAR FAVORITOS
  const handleAddToFavorites = () => {
    if (!game) return;

    const isAlreadyFavorite = favoritesIds.some(favId => favId === game.id);

    if (!isAlreadyFavorite) {
      const updatedFavorites = [...favoritesIds, game.id];
      setFavoritesIds(updatedFavorites);
      alert(`¡${game.title} añadido a favoritos!`);
    } else {
      const updatedFavorites = favoritesIds.filter(favId => favId !== game.id);
      setFavoritesIds(updatedFavorites);
      alert(`¡${game.title} quitado de favoritos!`);
    }
  };

  // FUNCIÓN PARA OBTENER RESEÑAS DEL BACKEND
  const fetchReviews = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/reviews/game/${id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error("Error cargando reseñas:", error);
    }
  };

  // FUNCIÓN PARA ENVIAR RESEÑAS AL BACKEND
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (rating === 0 || !comment.trim()) {
      alert("Por favor, selecciona una calificación y escribe un comentario");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gameId: parseInt(id),
          userName: "Usuario",
          rating: rating,
          comment: comment,
        }),
      });

      if (response.ok) {
        const newReview = await response.json();
        console.log("✅ Reseña enviada:", newReview);

        setRating(0);
        setComment("");
        setHoverRating(0);
        fetchReviews();

        alert("¡Reseña enviada correctamente!");
      } else {
        alert("Error al enviar la reseña");
      }
    } catch (error) {
      console.error("Error enviando reseña:", error);
      alert("Error de conexión");
    }
  };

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
      {/* 🧭 NAVBAR FUNCIONAL */}
      <Navbar onClickMenu={toggleSidebar} favoritesIds={favoritesIds} />

      {/* 📂 SIDEBAR FUNCIONAL */}
      <Sidebar isOpen={isOpenSidebar} />

      {/* CONTENIDO PRINCIPAL */}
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
                    className={`carousel-item ${index === currentSlide ? "active" : ""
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
                <button className="btn-secondary" onClick={handleAddToFavorites}>
                  <i className="fas fa-heart"></i>
                  {favoritesIds.includes(game.id) ? " Quitar de Favoritos" : " Añadir a Favoritos"}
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
                    className={`${isHalf ? "fas fa-star-half-alt" :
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
                      className={`${isFilled ? "fas" : "far"} fa-star ${isFilled ? "filled" : ""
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
                value={comment}
                onChange={(e) => setComment(e.target.value)}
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
              Reseñas de la Comunidad ({reviews.length})
            </h3>

            <div className="reviews-list">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <article key={review._id} className="review-card">
                    <div className="review-header">
                      <span className="user-name">{review.userName}</span>
                      <div className="review-stars">
                        {[...Array(5)].map((_, i) => (
                          <i
                            key={i}
                            className={`fas fa-star ${i < review.rating ? "filled" : ""
                              }`}
                          ></i>
                        ))}
                      </div>
                    </div>
                    <p className="review-text">{review.comment}</p>
                    <small className="review-date">
                      {new Date(review.createdAt).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </small>
                  </article>
                ))
              ) : (
                <p>No hay reseñas aún. ¡Sé el primero en comentar!</p>
              )}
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
                  <strong>OS:</strong> Windows 10 64-bit /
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
                  <strong>OS:</strong> Windows 10 64-bit / Windows 11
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

      {/* ⚓ FOOTER */}
      <Footer />
    </>
  );
};

export default Detail;