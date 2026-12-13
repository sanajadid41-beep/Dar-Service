import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyReservations.css';

function MyReservations() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const savedReservations = JSON.parse(
      localStorage.getItem('reservations') || '[]'
    );

    setReservations(savedReservations);
  }, []);

  const handleDelete = (id) => {
    const updatedReservations = reservations.filter(
      (reservation) => reservation.id !== id
    );

    setReservations(updatedReservations);

    localStorage.setItem(
      'reservations',
      JSON.stringify(updatedReservations)
    );
  };

  return (
    <main className="reservations-page">

      <section className="reservations-heading">
        <h1>Mes réservations</h1>
        <p>Consultez et gérez vos réservations.</p>
      </section>

      <section className="reservations-list">

        {reservations.length > 0 ? (
          reservations.map((reservation) => (
            <div className="reservation-card" key={reservation.id}>

              <h3>{reservation.service}</h3>

              <p>
                Prestataire : {reservation.providerNom}
              </p>

              <p>Date : {reservation.date}</p>

              <p>Heure : {reservation.heure}</p>

              <p>Adresse : {reservation.adresse}</p>

              {reservation.description && (
                <p>Description : {reservation.description}</p>
              )}

              <span className="reservation-status">
                En attente
              </span>

              <button
                className="delete-button"
                onClick={() => handleDelete(reservation.id)}
              >
                Supprimer
              </button>

            </div>
          ))
        ) : (
          <div className="empty-reservations">
            <h2>Aucune réservation</h2>
            <p>Vous n'avez pas encore effectué de réservation.</p>

            <Link to="/prestataires" className="primary-button">
              Trouver un prestataire
            </Link>
          </div>
        )}

      </section>

    </main>
  );
}

export default MyReservations;