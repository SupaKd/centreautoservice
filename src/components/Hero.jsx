import { Phone, Clock, ChevronDown } from "lucide-react";
import { GARAGE_INFO, HERO_IMAGES } from "../constants/garageData";

export default function Hero() {
  const handleCallClick = () => {
    window.location.href = `tel:${GARAGE_INFO.phone}`;
  };

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollDown = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <img
          src={HERO_IMAGES.background}
          alt="Garage automobile moderne"
          className="hero-background-image"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <img src="/logo.jpg" alt="logo" />
        </div>

        <h1 className="hero-title">
          Votre véhicule mérite
          <br />
          <span className="hero-title-accent">les meilleurs soins</span>
        </h1>

        <p className="hero-description">
          Expert automobile multimarques depuis plus de 20 ans. Entretien,
          réparation et diagnostic de votre véhicule en toute confiance.
        </p>

        <div className="hero-actions">
          <button onClick={handleCallClick} className="btn btn-primary">
            <Phone size={20} />
            Appeler maintenant
          </button>
          <button onClick={handleContactClick} className="btn btn-secondary">
            Prendre rendez-vous
          </button>
        </div>

        <div className="hero-info">
          <div className="hero-info-item">
            <Clock size={18} />
            <span>{GARAGE_INFO.hours}</span>
          </div>
          <div className="hero-info-item">
            <Phone size={18} />
            <span>{GARAGE_INFO.phone}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="hero-scroll"
        aria-label="Défiler vers le bas"
      >
        <ChevronDown size={24} />
      </button>
    </section>
  );
}
