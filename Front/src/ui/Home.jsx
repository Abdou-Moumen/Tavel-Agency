
import BannerBackground from "../Assets/home-banner-background.png";
import BannerImage from "../Assets/Trip-pana.png";
import Navbar from "./Navbar";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


const Accueil = () => {


  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/login");
  };

  return (
    <div className="home-container">
      <Navbar />
      <div className="home-banner-container">
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="" />
        </div>
        <div className="home-text-section">
          <h1 className="primary-heading">Obtenez Facilement Votre Visa pour Voyager</h1>
          <p className="primary-text">
            Notre agence de voyage soccupe de toutes les démarches nécessaires pour obtenir votre visa, afin que vous puissiez voyager sans tracas.
          </p>
          <button className="secondary-button home-btn " onClick={handleClick}>
            Demander Maintenant <FiArrowRight />{" "}
          </button>
        </div>
        <div className="home-image-section">
          <img src={BannerImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Accueil;