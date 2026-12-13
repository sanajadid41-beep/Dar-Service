import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Providers from './pages/Providers';
import ProviderProfile from './pages/ProviderProfile';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import MyReservations from './pages/MyReservations';

import './App.css';

function App() {
  return (
    <div className="app">

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prestataires" element={<Providers />} />
        <Route path="/prestataire/:id" element={<ProviderProfile />} />
        <Route path="/reservation/:id" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/mes-reservations" element={<MyReservations />} />
      </Routes>

      <Footer />

    </div>
  );
}

export default App;