
// import Logo from "../Assets/Logo.svg";
import { BsTwitter } from "react-icons/bs";
import { SiLinkedin } from "react-icons/si";
import { BsYoutube } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";
// import Logo from "../Assets/Logo.png";

const Pied = () => {
  return (
    <div className="footer-wrapper">
      <div className="footer-section-one">
        <div className="footer-logo-container">
          {/* <img src={Logo} alt="" /> */}
        </div>
        <div className="footer-icons">
          <BsTwitter />
          <SiLinkedin />
          <BsYoutube />
          <FaFacebookF />
        </div>
      </div>
      <div className="footer-section-two">
        <div className="footer-section-columns">
          <span>Qualité</span>
          <span>Aide</span>
          <span>Partager</span>
          <span>Carrières</span>
          <span>Témoignages</span>
          <span>Travail</span>
        </div>
        <div className="footer-section-columns">
          <span>244-5333-7783</span>
          <span>bonjour@food.com</span>
          <span>presse@food.com</span>
          <span>contact@food.com</span>
        </div>
        <div className="footer-section-columns">
          <span>Termes et Conditions</span>
          <span>Politique de Confidentialité</span>
        </div>
      </div>
    </div>
  );
};

export default Pied;