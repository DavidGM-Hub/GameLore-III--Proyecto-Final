import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = ({ onClickMenu, favoritesIds }) => {

 
  
  // 🆕 FUNCIÓN PARA SCROLL A CATÁLOGO
   const scrollToInicio = () => {
    if (window.location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {

      window.location.href = "/";
    }
  };
  

  const scrollToCatalog = () => {
    if (window.location.pathname === "/") {
      const catalogSection = document.getElementById("catalog-section");
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = "/#catalog-section";
    }
  };

 
  const scrollToFavorites = () => {
    if (window.location.pathname === "/") {
      const favoritesSection = document.getElementById("favorites-section");
      if (favoritesSection) {
        favoritesSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = "/#favorites-section";
    }
  };

  const scrollToSoporte = () => {
    if (window.location.pathname === "/") {
      const favoritesSection = document.getElementById("Support-section");
      if (favoritesSection) {
        favoritesSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = "/#Support-section";
    }
  };

  return (
    <header className="navbar">
      <button className="menu-toggle" onClick={onClickMenu}>
        <i className="fas fa-bars"></i>
      </button>
      <div className="logo">
        <Link to="/">
          <span>Game</span>
          <span className="orange">Lore</span>
        </Link>
      </div>
      <nav className="nav-links">
        <Link to="/" onClick={scrollToInicio} style={{cursor: 'pointer'}}>Inicio</Link>
        
        {/* 🆕 CATÁLOGO CON SCROLL */}
        <a href="#" onClick={scrollToCatalog} style={{cursor: 'pointer'}}>
          Catálogo
        </a>
        
        {/* 🆕 FAVORITOS CON SCROLL */}
        <a href="#" onClick={scrollToFavorites} style={{cursor: 'pointer'}}>
          <i className="fas fa-heart"></i> Favoritos
          <span className="fav-count" style={{ marginLeft: 5 }}>
            {favoritesIds.length}
          </span>
        </a>
        
        <a href="#" onClick={ scrollToSoporte} style={{cursor: 'pointer'}}>Soporte</a>
      </nav>
    </header>
  );
};

export default Navbar;