import React, { useState } from 'react';
import { prestataires } from '../data';
import ProviderCard from '../components/ProviderCard';
import './Providers.css';

function Providers() {
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState('Tous');

  const services = [
    'Tous',
    'Ménage',
    'Plomberie',
    'Électricité',
    'Jardinage',
    'Peinture'
  ];

  const filteredProviders = prestataires.filter((provider) => {
    const matchesSearch =
      provider.nom.toLowerCase().includes(search.toLowerCase()) ||
      provider.ville.toLowerCase().includes(search.toLowerCase());

    const matchesService =
      selectedService === 'Tous' ||
      provider.service === selectedService;

    return matchesSearch && matchesService;
  });

  return (
    <main className="providers-page">

      <section className="providers-heading">
        <h1>Nos prestataires</h1>
        <p>
          Trouvez le professionnel adapté à vos besoins.
        </p>
      </section>

      <section className="providers-filters">

        <input
          type="text"
          placeholder="Rechercher par nom ou ville..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
        >
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

      </section>

      <section className="providers-grid">

        {filteredProviders.length > 0 ? (
          filteredProviders.map((provider) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
            />
          ))
        ) : (
          <p>Aucun prestataire trouvé.</p>
        )}

      </section>

    </main>
  );
}

export default Providers;