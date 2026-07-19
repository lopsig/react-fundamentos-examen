import './Header.css';

export const Header = () => {
  return (
    <header className="hero-header">
      <div className="hero-container">
        <div className="hero-badge-container">
          <span className="hero-tag">TEMPORADA 2026</span>
        </div>
        <h1 className="hero-title">
          Catálogo <span className="title-highlight">Élite</span> de Futbolistas
        </h1>
        <p className="hero-description">
          Bienvenido al centro de estadísticas. Explora fichas técnicas detalladas de los jugadores, incluyendo su edad, fecha de nacimiento, dorsal oficial, posición táctica en el campo, selección nacional y club actual. Toda la información consolidada en un solo lugar.
        </p>
        <div className="hero-stats-row">
          <div className="hero-stat-card">
            <span className="stat-icon">🌎</span>
            <span className="stat-text">Selecciones</span>
          </div>
          <div className="hero-stat-card">
            <span className="stat-icon">🏢</span>
            <span className="stat-text">Clubes</span>
          </div>
          <div className="hero-stat-card">
            <span className="stat-icon">📊</span>
            <span className="stat-text">Estadísticas</span>
          </div>
        </div>
      </div>
    </header>
  );
};