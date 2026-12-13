import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <main className="home">

      <section className="hero">
        <div className="hero-content">

          <p className="hero-subtitle">
            BIENVENUE SUR DAR SERVICE
          </p>

          <h1>
            Trouvez le bon professionnel
            pour vos besoins à domicile.
          </h1>

          <p className="hero-description">
            Découvrez des prestataires qualifiés près de chez vous
            et réservez vos services en toute simplicité.
          </p>

          <Link to="/prestataires" className="primary-button">
            Trouver un prestataire
          </Link>

        </div>

        <div className="hero-decoration">
          <div className="hero-circle">
            <span>Dar</span>
            <strong>Service</strong>
            <p>Vos services, simplement.</p>
          </div>
        </div>
      </section>

      <section className="home-services">
        <h2>Nos services</h2>

        <p>
          Trouvez le professionnel dont vous avez besoin.
        </p>

        <div className="service-list">
          <div className="service-item">Ménage</div>
          <div className="service-item">Plomberie</div>
          <div className="service-item">Électricité</div>
          <div className="service-item">Jardinage</div>
          <div className="service-item">Peinture</div>
        </div>

        <Link to="/prestataires" className="secondary-button">
          Voir tous les prestataires
        </Link>
      </section>

    </main>
  );
}

export default Home;