import "./Sidebar.css";

const Sidebar = ({ isOpen = false }) => {
  return (
    <aside className={`${isOpen ? "active" : ""} sidebar`} id="sidebar">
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
  );
};

export default Sidebar;
