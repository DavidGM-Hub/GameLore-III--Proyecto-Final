import DataJson from "../../jsons/games.json";
import GameCard from "../GameCard/GameCard";

import "./Favorites.css";

const Favorites = ({ favoritesIds = [], setFavoritesIds }) => {
  const data = DataJson.filter((item) => favoritesIds.includes(item.id));

  return (
    <div className="section_favs">
      <section id="favoritos-section" className="favoritos-section">
        <section className="text_favs">
          <h2>Favoritos</h2>
        </section>
        <div id="favoritos-container" className="juegos-grid favoritos-grid">
          {data.map((item) => (
            <GameCard
              key={item.id}
              item={item}
              favoritesIds={favoritesIds}
              setFavoritesIds={setFavoritesIds}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Favorites;
