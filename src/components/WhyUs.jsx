import { WHY_US } from '../constants/garageData';

export default function WhyUs() {
  return (
    <section className="why-us">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Pourquoi nous choisir ?</h2>
        </div>

        <div className="why-us-grid">
          {WHY_US.map((item) => (
            <WhyUsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="why-us-card">
      <div className="why-us-icon">
        <Icon size={28} />
      </div>
      <h3 className="why-us-title">{item.title}</h3>
      <p className="why-us-description">{item.description}</p>
    </div>
  );
}