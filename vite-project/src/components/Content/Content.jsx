
import { Link } from "react-router-dom";

const imgAmongUs = "/imgcards/Among US.jpg";
const imgAmongUsTV = "/imgcards/AmongUsTV.webp";
const imgApexLegends = "/imgcards/Apex Legends.jpg";
const imgARK = "/imgcards/ARK.avif";
const imgAssettoCorsa = "/imgcards/Asseto Corsa.avif";
const imgBattlefield6 = "/imgcards/Battlefield 6.png";
const imgBlackOps3 = "/imgcards/Black ops 3.jpeg";
const imgBorderland4 = "/imgcards/Borderland 4.avif";
const imgCallofDutyBlackOps7 = "/imgcards/Call of Duty Black Ops 7.jpg";
const imgCallofDutyWarzone = "/imgcards/Call of duty Warzone.avif";
const imgCSGO = "/imgcards/CSGO.jpg";
const imgDBZXenoverse1 = "/imgcards/DBZXenoverse 1.jpg";
const imgDGX2 = "/imgcards/DGX 2.jpg";
const imgDoomEternal = "/imgcards/Doom eternal.jpg";
const imgEASPORTSFC25 = "/imgcards/EA SPORTS FC™ 25.jpg";
const imgFornite = "/imgcards/Fornite.png";
const imgGarrysMod = "/imgcards/Garrys mod.jpg";
const imgGearsofWarReloaded = "/imgcards/Gears of war Reloaded.jpg";
const imgGenshinImpact = "/imgcards/Genshin Impact.avif";
const imgGODOFWAR_RAGNAROK = "/imgcards/GOD OF WAR RAGNAROL.jpg";
const imgGODOFWAR = "/imgcards/GOD OF WAR.jpg";
const imgGTA5 = "/imgcards/GTA 5.jpg";
const imgHaloInfinite = "/imgcards/Halo infinite.jpg";
const imgHaloMasterChief = "/imgcards/Halo master chief collection.jpg";
const imgLeft4Dead = "/imgcards/left4Dead.jpg";
const imgMegaBonk = "/imgcards/MegaBonk.jpg";
const imgMinecraft2 = "/imgcards/Minecraft.avif";
const imgMinecraft = "/imgcards/Minecraft.avif";
const imgMortalKombat1 = "/imgcards/Mortal Kombat 1.jpeg";
const imgPeak = "/imgcards/Peak.jpg";
const imgPICOPARK = "/imgcards/PICO PARK.avif";
const imgProjectZomboid = "/imgcards/Project zomboid.jpg";
const imgRainbowSix = "/imgcards/Rainbow Six.avif";
const imgRDRII = "/imgcards/RDR II.avif";
const imgRedisentEvil5 = "/imgcards/Redisent evil 5.avif";
const imgRepo = "/imgcards/Repo.jpg";
const imgResident4Remake = "/imgcards/Resident 4 Remake.webp";
const imgResidentEvil5 = "/imgcards/Resident evil 5.avif";
const imgRocketLeague = "/imgcards/Rocket league.jpeg";
const imgRUST = "/imgcards/RUST.webp";
const imgSchedule = "/imgcards/Schedule.jpeg";
const imgSilksong = "/imgcards/Silksong.jpg";
const imgSkate = "/imgcards/Skate.jpg";
const imgSouthParkGame = "/imgcards/South park Game.webp";
const imgStardewValley = "/imgcards/Stardew Valley.jpg";
const imgSubnautica = "/imgcards/Subnautica.avif";
const imgTerraria = "/imgcards/Terraria.jpg";
const imgValorant = "/imgcards/Valorant.jpg";
const imgVillageResidentEvil = "/imgcards/Village Resident Evil.jpg";
const imgWOW = "/imgcards/WOW.jpg";


import React, { useState } from "react";
import "./Content.css";

const Content = ({ favorites, setFavorites }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };
  const gridClass = isExpanded ? "juegos-grid expanded" : "juegos-grid";
  const buttonText = isExpanded ? "Ver menos" : "Ver más";

  const handleButtonClick = (e) => {
    e.preventDefault();
    const heartIcon = e.currentTarget.querySelector('i');


    if (heartIcon.classList.contains('fa-regular')) {
      heartIcon.classList.remove('fa-regular');
      heartIcon.classList.add('fa-solid');

    } else {
      heartIcon.classList.remove('fa-solid');
      heartIcon.classList.add('fa-regular');

    }


  }
  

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
          <article className="game-card" data-genre="fps" id="Battlefield" >
            <div className="card-media">
              <img src="/imgcards/Battlefield 6.png" alt="Battlefield 6" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-steam"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">Battlefield 6</h3>
              <div className="card-meta">
                <span className="price">
                  Desde <strong>67.914,33 COP</strong>
                </span>
                <span className="rating">⭐ 4.5</span>
              </div>
              <div className="genre-pill">Táctico / FPS</div>
            </div>
          </article>

          <article className="game-card" data-genre="aventura">
            <div className="card-media">
              <img src="/imgcards/Fornite.png" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">Fornite</h3>
              <div className="card-meta">
                <span className="price">Gratis</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Battle Royale</div>
            </div>
          </article>

          <article className="game-card" data-genre="aventura">
            <div className="card-media">
              <img src="/imgcards/Minecraft.avif" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">Minecraft</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          <article className="game-card">
            <div className="card-media">
              <img src="/imgcards/WOW.jpg" alt="World of Warcraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">World of Warcraft</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">MMORPG/Aventura</div>
            </div>
          </article>

          <article className="game-card">
            <div className="card-media">
              <img src="/imgcards/Rocket league.jpeg" alt="Rocket league" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">Rocket league</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Accion/Deporte</div>
            </div>
          </article>

          <article className="game-card">
            <div className="card-media">
              <img src="/imgcards/RUST.webp" alt="RUST" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">RUST</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Accion/Deporte</div>
            </div>
          </article>

          <article className="game-card">
            <div className="card-media">
              <img src="/imgcards/AmongUsTV.webp" alt="Among Us" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform">
                  <i className="fa-brands fa-windows"></i>
                </span>
                <span className="heart" onClick={handleButtonClick}>
                  <i className="fa-regular fa-heart"></i>
                </span>
              </div>
              <h3 className="card-title">Among Us</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/2D</div>
            </div>
          </article>

          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Apex Legends.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Apex legends</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/BattleRoyale</div>
            </div>
          </article>

          {/* Game Card 2: Valorant */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Valorant.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Valorant</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/BattleRoyale</div>
            </div>
          </article>

          {/* Game Card 3: MegaBonk */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/MegaBonk.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">MegaBonk</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Roguelike/Accion</div>
            </div>
          </article>

          {/* Game Card 4: PICO PARK */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/PICO PARK.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">PICO PARK</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/Cooperativo</div>
            </div>
          </article>

          {/* Game Card 5: Resident Evil 5 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Resident evil 5.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Resident Evil 5</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/Cooperativo</div>
            </div>
          </article>

          {/* Game Card 6: Schedule */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Schedule.jpeg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Schedule</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Simulacion/Crimen</div>
            </div>
          </article>

          {/* Game Card 7: Dragon Ball Xenoverse */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/DBZXenoverse 1.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Dragon Ball Xenoverse</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Anime/Lucha</div>
            </div>
          </article>

          {/* Game Card 8: Call of Duty Black Ops 7 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Call of Duty Black Ops 7.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Call of Duty Black Ops 7</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/Accion</div>
            </div>
          </article>

          {/* Game Card 9: Project Zomboid */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Project zomboid.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Project Zomboid</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Supervivencia/Terror</div>
            </div>
          </article>

          {/* Game Card 10: Rainbow Six Siege X */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Rainbow Six.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Rainbow Six Siege X</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">FPS/Tactico</div>
            </div>
          </article>

          {/* Game Card 11: Doom Eternal */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Doom eternal.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Doom Eternal</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">FPS/Tactico</div>
            </div>
          </article>

          {/* Game Card 12: Asseto Corsa */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Asseto Corsa.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Asseto Corsa</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Carreras</div>
            </div>
          </article>

          {/* Game Card 13: Call of Duty Black ops 3 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Black ops 3.jpeg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Call of Duty Black ops 3</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 14: R.E.P.O */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Repo.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">R.E.P.O</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 15: Left 4 Dead */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/left4.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Left 4 Dead</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 16: Terraria */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Terraria.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Terraria</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 17: Hollow Knight: Silksong */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Silksong.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Hollow Knight: Silksong</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 18: Stardew Valley */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Stardew Valley.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Stardew Valley</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 19: Genshin Impact */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Genshin impact.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Genshin Impact</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 20: Resident Evil Village */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Village Resident Evil.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Resident Evil Village</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 21: South Park: Retaguardia en peligro */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/South park Game.webp" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">South Park: Retaguardia en peligro</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 22: Borderland 4 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Borderland 4.avif" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Borderland 4</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 23: Resident evil: 4 Remake */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Resident 4 Remake.webp" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Resident evil: 4 Remake</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 24: Mortal Kombat 1 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Mortal Kombat 1.jpeg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Mortal Kombat 1</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 25: Garry's Mod */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Garrys mod.jpg" alt="Fornite" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Garry's Mod</h3>
              <div className="card-meta">
                <span className="price">0000</span>
                <span className="rating">⭐ 4.2</span>
              </div>
              <div className="genre-pill">Multijugador/accion</div>
            </div>
          </article>

          {/* Game Card 26: Grand Theft Auto V */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/GTA 5.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Grand Theft Auto V</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 27: Red Dead Redemption II */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/RDR II.avif" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Red Dead Redemption II</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 28: God of War Ragnarok */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/GOD OF WAR RAGNAROL.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">God of War Ragnarok</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 29: Gears of War Reloaded */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Gears of war Reloaded.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Gears of War Reloaded</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 30: Skate 4 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Skate.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Skate 4</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 31: EA SPORTS FC™ 25 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/EA SPORTS FC™ 25.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">EA SPORTS FC™ 25</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 32: Halo Master Chief Collection */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Halo master chief collection.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Halo Master Chief Collection</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 33: Call of Duty Warzone */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Call of duty Warzone.avif" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Call of Duty Warzone</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 34: Peak */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Peak.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Peak</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 35: Counter Strike */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/CSGO.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Counter Strike</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 36: Dragon ball Xenoverse 2 */}
          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/DGX 2.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Dragon ball Xenoverse 2</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>

          {/* Game Card 37: Halo infinite */}

          <article className="game-card">
            <div className="card-media">
              <img src="imgcards/Halo infinite.jpg" alt="Minecraft" />
            </div>
            <div className="card-overlay">
              <div className="overlay-top">
                <span className="platform"><i className="fa-brands fa-windows"></i></span>
                <span className="heart" onClick={handleButtonClick}><i className="fa-regular fa-heart"></i></span>
              </div>
              <h3 className="card-title">Halo infinite</h3>
              <div className="card-meta">
                <span className="price">12.565,05 COP</span>
                <span className="rating">⭐ 4.8</span>
              </div>
              <div className="genre-pill">Sandbox / Aventura</div>
            </div>
          </article>


        </div>
      </div>

      <div className="more_controls">
        <button id="toggleMoreGames" type="button" onClick={toggleExpansion}>{buttonText}</button>
      </div>






    </>
  );
};

export default Content;
