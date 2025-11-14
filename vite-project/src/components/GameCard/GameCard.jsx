import { useEffect, useState } from "react";
import "./GameCard.css";

const GameCard = ({ item, favoritesIds, setFavoritesIds }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setIsFavorite(favoritesIds.includes(item.id));
  }, [favoritesIds]);

  const toggleFavorite = () => {
    const favoritesIds = localStorage.favoritesIds
      ? JSON.parse(localStorage.favoritesIds)
      : [];

    const findId = favoritesIds.find((value) => value === item.id);
    let newData = [];

    if (findId) {
      newData = favoritesIds.filter((value) => value !== item.id);
    } else {
      newData = [...favoritesIds, item.id];
    }

    setFavoritesIds(newData);
  };

  return (
    <article className="game-card" id={item.id}>
      <div className="card-media">
        <img src={item.img} alt={item.title} />
      </div>
      <div className="card-overlay">
        <div className="overlay-top">
          <span className="platform">
            <i className="fa-brands fa-steam"></i>
          </span>
          <span className="heart" onClick={toggleFavorite}>
            <i
              className={`fa-heart ${isFavorite ? "fa-solid" : "fa-regular"}`}
            ></i>
          </span>
        </div>
        <h3 className="card-title">{item.title}</h3>
        <div className="card-meta">
          <span className="price">
            Desde <strong>{item.price}</strong>
          </span>
          <span className="rating">⭐ {item.raking}</span>
        </div>
        <div className="genre-pill">{item.pillDescription}</div>
      </div>
    </article>
  );
};

export default GameCard;
