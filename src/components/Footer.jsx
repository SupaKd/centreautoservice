import { GARAGE_INFO } from '../constants/garageData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-text">
            © {currentYear} {GARAGE_INFO.name} - Tous droits réservés
          </p>
          <p className="footer-text">
          89 Rue Castellion, 01100 Oyonnax
          </p>
        </div>
      </div>
    </footer>
  );
}