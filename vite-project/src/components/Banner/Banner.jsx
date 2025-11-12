import Img1 from "../../../../imgcards/ARK.avif";
import Img2 from "../../../../imgcards/Call of Duty Black Ops 7.jpg";
import Img3 from "../../../../imgcards/CSGO.jpg";
import Img4 from "../../../../imgcards/MegaBonk.jpg";
import Img5 from "../../../../imgcards/Among US.jpg";

import "./Banner.css";

const Banner = () => {
  return (
    <div className="banner">
      <section className="banner">
        <img src={Img1} className="banner-slide" alt="" />
        <img
          src={Img2}
          className="banner-slide active"
          alt="Call of Duty Black Ops 7"
        />
        <img src={Img3} className="banner-slide" alt="Rainbow Six" />
        <img src={Img4} className="banner-slide" alt="MegaBonk" />
        <img src={Img5} className="banner-slide" alt="Doom Eternal" />

        <div className="banner-text">
          <h1>GameLore</h1>
          <p>Descubre la historia detrás de cada mundo</p>
        </div>
      </section>
    </div>
  );
};

export default Banner;
