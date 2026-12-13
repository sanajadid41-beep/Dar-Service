import React from 'react';
import { Link } from 'react-router-dom';
import './ProviderCard.css'

function ProviderCard({ provider }) {
  return (
    <div className="provider-card">

      <div className="provider-avatar">
        {provider.nom.charAt(0)}
      </div>

      <div className="provider-info">
        <h3>{provider.nom}</h3>

        <p className="provider-service">
          {provider.service}
        </p>

        <p>{provider.ville}</p>

        <p>⭐ {provider.note} / 5</p>

        <p className="provider-price">
          À partir de {provider.prix} DH
        </p>

        <Link
          to={`/prestataire/${provider.id}`}
          className="card-button"
        >
          Voir le profil
        </Link>
      </div>

    </div>
  );
}

export default ProviderCard;