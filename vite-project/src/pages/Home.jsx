import { useState } from "react";
import Banner from "../components/Banner/Banner";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import Carousel from "../components/carousel/carousel";
import Content from "../components/Content/Content";
import Favorites from "../components/Favorites/Favorites";
import Generos from "../components/Generos/Generos";
import Footer from "../components/Footer/Footer";


const Home = () => {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);

  const toggleSidebar = () => {
    setIsOpenSidebar(!isOpenSidebar);
  };

  return (
    <>
      <Navbar onClickMenu={toggleSidebar} />
      <Sidebar isOpen={isOpenSidebar} />
      <Banner />
      <Carousel />
      <Content />
      <Favorites />
      <Generos />
      <Footer />

    </>
  );
};

export default Home;
