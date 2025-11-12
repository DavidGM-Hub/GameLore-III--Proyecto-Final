import './Favorites.css';
import React, { useEffect, useState } from "react";

const Favorites = () => {
    
    
    
    return (
        <div className="section_favs">
            <section id="favoritos-section" className="favoritos-section">
                <section className="text_favs">
                    <h2>Favoritos</h2>
                </section>
                <div id="favoritos-container" className="juegos-grid favoritos-grid"></div>
            </section>

        </div>
    );
};

export default Favorites;