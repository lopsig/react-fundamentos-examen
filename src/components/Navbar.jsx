import { useEffect, useState } from "react";
import './Navbar.css';

export const Navbar = () => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const handlePlayersLoaded = (e) => {
      setTotal(e.detail);
    };
    
    window.addEventListener('players-loaded', handlePlayersLoaded);
    
    // If the players were already loaded before component mounted
    if (window.totalJugadores !== undefined) {
      // setTotal(window.totalJugadores);
    }
    
    return () => {
      window.removeEventListener('players-loaded', handlePlayersLoaded);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-accent">⚽ Fut</span>Catalog
        </div>
        <div className="navbar-stats">
          <span className="stats-label">Total Jugadores:</span>
          <span className="stats-badge">{total}</span>
        </div>
      </div>
    </nav>
  );
};