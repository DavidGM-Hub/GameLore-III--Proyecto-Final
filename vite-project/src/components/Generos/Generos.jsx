
import "./Generos.css";

const Generos = () => {
    return (
        <div className="generos-section">
            <section className="generos">
                <h2>Géneros en Tendencia</h2>
                <div className="contenedor-generos">
                    <div className="genero-card">
                        <i className="fa-solid fa-person-running"></i>
                        <h3>Acción</h3>
                        <p>proximamente..</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-map"></i>
                        <h3>Aventuras</h3>
                        <p>proximamente...</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-gun"></i>
                        <h3>Disparos</h3>
                        <p>proximamente..</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-dragon"></i>
                        <h3>RPG</h3>
                        <p>proximamente..</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-car"></i>
                        <h3>Simulación</h3>
                        <p>proximamente..</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-chess"></i>
                        <h3>Estrategia</h3>
                        <p>proximamente..</p>
                    </div>

                    <div className="genero-card">
                        <i className="fa-solid fa-ghost"></i>
                        <h3>Indie</h3>
                        <p>proximamente..</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Generos;