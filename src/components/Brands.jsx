import { BRANDS } from '../constants/garageData';

export default function Brands() {
  return (
    <section className="brands">
      <div className="container">
        <h3 className="brands-title">Toutes marques acceptées</h3>
        
        <div className="brands-list">
          {BRANDS.map((brand) => (
            <div key={brand} className="brand-item">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}