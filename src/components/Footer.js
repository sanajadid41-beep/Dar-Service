import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Dar Service</h2>
          <p>Vos services à domicile en toute simplicité.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Accueil</Link>
          <Link to="/prestataires">Prestataires</Link>
          <Link to="/mes-reservations">Mes réservations</Link>
        </div>

        <p className="copyright">
          © 2026 Dar Service. Tous droits réservés.
        </p>

      </div>
    </footer>
  );
}

export default Footer;