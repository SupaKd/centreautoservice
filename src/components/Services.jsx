import { SERVICES } from '../constants/garageData';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nos prestations</h2>
          <p className="section-description">
            Un service complet pour l'entretien et la réparation de votre véhicule
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-image">
        <img src={service.image} alt={service.title} />
        <div className="service-card-overlay"></div>
      </div>
      
      <div className="service-card-content">
        <div className="service-icon">
          <Icon size={28} />
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
      </div>
    </article>
  );
}