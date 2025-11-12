import React, { useEffect, useRef } from 'react'; // Importar hooks
import './Carousel.css';
const Carousel = () => {
    const carruselRef = useRef(null);
    useEffect(() => {
        const carrusel = carruselRef.current;
        if (!carrusel) return;

        const paso = 300;
        const intervalTime = 2000;

        const autoScroll = setInterval(() => {
            const scrollMax = carrusel.scrollWidth - carrusel.clientWidth;

            if (Math.ceil(carrusel.scrollLeft) >= scrollMax) {
                carrusel.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                carrusel.scrollBy({ left: paso, behavior: 'smooth' });
            }
        }, intervalTime);

        return () => clearInterval(autoScroll);

    }, []);

    const games = [


        { id: 1, src: '/imgcards/Fornite.png', alt: 'Fornite' },
        { id: 2, src: '/imgcards/Rocket league.jpeg', alt: 'Rocket league' },
        { id: 3, src: '/imgcards/Minecraft 2.jpg', alt: 'Minecraft 2' },
        { id: 4, src: '/imgcards/Valorant.jpg', alt: 'Valorant' },
        { id: 5, src: '/imgcards/Subnautica.avif', alt: 'Subnautica' },
        { id: 6, src: '/imgcards/CSGO.jpg', alt: 'CSGO' },
        { id: 7, src: '/imgcards/WOW.jpg', alt: 'WOW' },
        { id: 8, src: '/imgcards/Battlefield 6.png', alt: 'Battlefield 6' },
        { id: 9, src: '/imgcards/RUST.webp', alt: 'RUST' }

    ];



    return (
        <section className="seccion-carrusel">
            <div className="carrusel" ref={carruselRef}>
                {games.map((game) => (
                    <div key={game.id}>
                        <img src={game.src} alt={game.alt} />
                    </div>
                ))}

            </div>
        </section>
    );
};



export default Carousel;

