import { useState } from "react";
import DataJson from "../../jsons/games.json";
import GameCard from "../GameCard/GameCard";

import "./Content.css";

const Content = ({ favoritesIds, setFavoritesIds }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };
  const gridClass = isExpanded ? "juegos-grid expanded" : "juegos-grid";
  const buttonText = isExpanded ? "Ver menos" : "Ver más";

  const games = DataJson;

  return (
    <>
      <div className="contenido">
        <section className="logo-container-top">
          <div className="logo-header">
            <div className="logo-container">
              <div className="logo-search">
                <a href="#" className="logo">
                  Game<span className="accent">Lore</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className={gridClass}>
          {games.map((item) => (
            <GameCard
              key={item.id}
              item={item}
              favoritesIds={favoritesIds}
              setFavoritesIds={setFavoritesIds}
            />
          ))}
        </div>
      </div>

      <div className="more_controls">
        <button id="toggleMoreGames" type="button" onClick={toggleExpansion}>
          {buttonText}
        </button>
      </div>
    </>
  );
};

export default Content;
