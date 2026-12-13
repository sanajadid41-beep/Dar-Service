import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="logo">
          Dar Service
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/prestataires">Prestataires</NavLink>
          <NavLink to="/mes-reservations">
            Mes réservations
          </NavLink>
        </nav>

        <Link to="/prestataires" className="header-button">
          Trouver un service
        </Link>

      </div>
    </header>
  );
}

export default Header;