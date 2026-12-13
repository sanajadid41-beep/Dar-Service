import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { prestataires } from '../data';
import './Booking.css'

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const provider = prestataires.find(
    (item) => item.id === Number(id)
  );

  const [date, setDate] = useState('');
  const [heure, setHeure] = useState('');
  const [adresse, setAdresse] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    document.title = 'Réservation | Dar Service';

    return () => {
      document.title = 'Dar Service';
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !heure || !adresse) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    const reservation = {
      id: Date.now(),
      providerId: provider.id,
      providerNom: provider.nom,
      service: provider.service,
      date,
      heure,
      adresse,
      description
    };

    const reservations = JSON.parse(
      localStorage.getItem('reservations') || '[]'
    );

    reservations.push(reservation);

    localStorage.setItem(
      'reservations',
      JSON.stringify(reservations)
    );

    navigate('/confirmation');
  };

  if (!provider) {
    return <h2>Prestataire introuvable.</h2>;
  }

  return (
    <main className="booking-page">

      <h1>Réserver un service</h1>

      <p>
        Prestataire sélectionné : <strong>{provider.nom}</strong>
      </p>

      <form onSubmit={handleSubmit} className="booking-form">

        <label>Date souhaitée *</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Heure souhaitée *</label>
        <input
          type="time"
          value={heure}
          onChange={(e) => setHeure(e.target.value)}
          required
        />

        <label>Adresse *</label>
        <input
          type="text"
          placeholder="Votre adresse"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          required
        />

        <label>Description du besoin</label>
        <textarea
          placeholder="Décrivez votre besoin..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit" className="primary-button">
          Confirmer la réservation
        </button>

      </form>

    </main>
  );
}

export default Booking;