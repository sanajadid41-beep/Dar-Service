import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { prestataires } from '../data';
import './ProviderProfile.css';

function ProviderProfile() {
  const { id } = useParams();

  const provider = prestataires.find(
    (item) => item.id === Number(id)
  );

  if (!provider) {
    return <h2>Prestataire introuvable.</h2>;
  }

  return (
    <main className="profile-page">

      <Link to="/prestataires" className="back-link">
        ← Retour aux prestataires
      </Link>

      <section className="profile-card">

        <div className="profile-avatar">
          {provider.nom.charAt(0)}
        </div>

        <div className="profile-info">
          <h1>{provider.nom}</h1>

          <span className="profile-service">
            {provider.service}
          </span>

          <p>📍 {provider.ville}</p>

          <p>⭐ {provider.note} / 5</p>

          <p>
            Expérience : {provider.experience}
          </p>

          <p className="profile-description">
            {provider.description}
          </p>

          <h3>À partir de {provider.prix} DH</h3>

          <Link
            to={`/reservation/${provider.id}`}
            className="primary-button"
          >
            Réserver ce prestataire
          </Link>
        </div>

      </section>

    </main>
  );
}

export default ProviderProfile;