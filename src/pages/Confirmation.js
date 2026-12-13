import React from 'react';
import { Link } from 'react-router-dom';
import './Confirmation.css';

function Confirmation() {
  const reservations = JSON.parse(
    localStorage.getItem('reservations') || '[]'
  );

  const lastReservation = reservations.length > 0
    ? reservations[reservations.length - 1]
    : null;

  return (
    <main className="confirmation-page">

      <div className="confirmation-card">

        <div className="confirmation-icon">
          ✓
        </div>

        <h1>Réservation confirmée !</h1>

        <p>
          Votre demande de réservation a été enregistrée
          avec succès.
        </p>

        {lastReservation && (
          <div className="confirmation-details">
            <h3>Détails de votre réservation</h3>

            <p>
              <strong>Prestataire :</strong> {lastReservation.providerNom}
            </p>

            <p>
              <strong>Service :</strong> {lastReservation.service}
            </p>

            <p>
              <strong>Date :</strong> {lastReservation.date}
            </p>

            <p>
              <strong>Heure :</strong> {lastReservation.heure}
            </p>

            <p>
              <strong>Adresse :</strong> {lastReservation.adresse}
            </p>
          </div>
        )}

        <Link to="/mes-reservations" className="primary-button">
          Voir mes réservations
        </Link>

        <Link to="/" className="back-home">
          Retour à l'accueil
        </Link>

      </div>

    </main>
  );
}

export default Confirmation;