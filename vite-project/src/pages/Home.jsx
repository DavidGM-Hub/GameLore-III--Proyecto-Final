import { useState } from "react";
import Banner from "../components/Banner/Banner";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import Carousel from "../components/carousel/carousel";
import Content from "../components/Content/Content";
import Favorites from "../components/Favorites/Favorites";
import Generos from "../components/Generos/Generos";
import Footer from "../components/Footer/Footer";
import { useLocalStorage } from "../hooks/useLocalStorage";

const Home = () => {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);

  const [favoritesIds, setFavoritesIds] = useLocalStorage("favoritesIds", []);

  const toggleSidebar = () => {
    setIsOpenSidebar(!isOpenSidebar);
  };

  return (
    <>
      <Navbar onClickMenu={toggleSidebar} favoritesIds={favoritesIds} />
      <Sidebar isOpen={isOpenSidebar} />
      <Banner />
      <section id="inicio-section">
      <Carousel />
      </section>
      <section id="catalog-section">
        <Content favoritesIds={favoritesIds} setFavoritesIds={setFavoritesIds} />
      </section>

      <section id="favorites-section">
        <Favorites favoritesIds={favoritesIds} setFavoritesIds={setFavoritesIds} />
      </section>
      <Generos />
      <section id="Support-section">
      <Footer />
      </section>
    </>
  );
};

export default Home;
