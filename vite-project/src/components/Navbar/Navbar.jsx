import "./Navbar.css";

const Navbar = ({ onClickMenu, favoritesIds }) => {
  return (
    <header className="navbar">
      <button
        className="menu-toggle"
        id="menu-toggle-btn"
        onClick={onClickMenu}
      >
        <i className="fas fa-bars"></i>
      </button>
      <div className="logo">
        <a href="#">
          {" "}
          <span>Game</span>
          <span className="orange">Lore</span>{" "}
        </a>
      </div>
      <nav className="nav-links">
        <a href="#">Inicio</a>
        <a href="#">Catálogo</a>
        <a href="#" id="favoritos-btn">
          <i className="fas fa-heart"></i> Favoritos
          <span id="fav-count" className="fav-count" style={{ marginLeft: 5 }}>
            {favoritesIds.length}
          </span>
        </a>
        <a href="#">Soporte</a>
      </nav>
    </header>
  );
};

export default Navbar;
