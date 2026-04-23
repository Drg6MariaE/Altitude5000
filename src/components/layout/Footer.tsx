import { Link } from "react-router-dom";
import "../../styles/Footer.css";

export const Footer = () => {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer-inner">
        <h3 className="site-footer-heading site-footer-support">Support</h3>
        <p className="site-footer-text site-footer-support-links">
          Livrare & retur
          <br />
          Termeni și condiții
          <br />
          Politica de confidențialitate
        </p>

        <h3 className="site-footer-heading site-footer-shop">Magazin</h3>
        <nav className="site-footer-text site-footer-shop-links" aria-label="Footer shop links">
          <Link to="/shop">Shop</Link>
          <br />
          <Link to="/subscriptions">Abonamente</Link>
          <br />
          <Link to="/about">Our Story</Link>
        </nav>

        <h3 className="site-footer-heading site-footer-contact">Contact</h3>
        <p className="site-footer-text site-footer-contact-details">
          România
          <br />
          contact@altitude5000.ro
          <br />
          +40 7XX XXX XXX
          <br />
          L–V: 09:00–17:00
        </p>

        <p className="site-footer-copyright">
          © 2026 Altitude 5000. Toate drepturile rezervate.
        </p>
      </div>
    </footer>
  );
};
