import './Footer.css';

const Footer = () => {
    return (
         <footer className="footer">
        <div className ="footer-content">
            <div className ="footer-section about">
                <h2>Game<span className="orange">Lore</span></h2>
                <p>Tu portal de información y reseñas de videojuegos. Jugando en serio desde 2023.</p>
            </div>

            <div className="footer-section links">
                <h3>Enlaces Rápidos</h3>
                <a href="#">Sobre Nosotros</a>
                <a href="#">Términos de Servicio</a>
                <a href="#">Política de Privacidad</a>
            </div>

            <div className="footer-section social">
                <h3>Síguenos</h3>
                <a href="#" target="_blank"><i className="fab fa-facebook-f"></i></a>
                <a href="#" target="_blank"><i className="fab fa-twitter"></i></a>
                <a href="#" target="_blank"><i className="fab fa-instagram"></i></a>
            </div>
        </div>
        <div className="footer-bottom">
            &copy; 2025 GameLore | Todos los derechos reservados.
        </div>
    </footer>
    );
};

export default Footer;