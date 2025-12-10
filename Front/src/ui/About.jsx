
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/Flying around the world-cuate.png";



const ASujet = () => {
  return (
    <div className="about-section-container">
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="" />
      </div>
      <div className="about-section-image-container">
        <img src={AboutBackgroundImage} alt="" />
      </div>
      <div className="about-section-text-container">
        <p className="primary-subheading">À Propos</p>
        <h1 className="primary-heading">
          Les Visas Sont Une Partie Importante De Vos Voyages
        </h1>
        <p className="primary-text">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et
          elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
        </p>
        <p className="primary-text">
          Non tincidunt magna non et elit. Dolor turpis molestie dui magnis
          facilisis at fringilla quam.
        </p>
        {/* <div className="about-buttons-container">
          <button className="secondary-button">En Savoir Plus</button>
          <button className="watch-video-button">
            <BsFillPlayCircleFill /> Voir la Vidéo
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default ASujet;