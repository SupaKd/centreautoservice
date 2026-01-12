import { GALLERY_IMAGES } from '../constants/garageData';

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Notre atelier</h2>
          <p className="section-description">
            Un espace moderne et équipé pour prendre soin de votre véhicule
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((image) => (
            <GalleryItem key={image.id} image={image} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({ image }) {
  return (
    <div className="gallery-item">
      <img src={image.url} alt={image.alt} />
      <div className="gallery-item-overlay">
        <span className="gallery-item-label">{image.alt}</span>
      </div>
    </div>
  );
}