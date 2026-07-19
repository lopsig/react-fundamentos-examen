import { useEffect, useState } from "react"
import { JugadorCard } from "./JugadorCard"
import './JugadorList.css'

const URL_API = "https://jugadores.up.railway.app/players?limit=20";

export const JugadorList = () => {
  const [jugadores, setJugadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCargando(true);

    fetch(URL_API)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const peticiones = data.data.map((jugador) => {
          return Promise.resolve(jugador);
        });

        return Promise.all(peticiones);
      })
      .then((detalles) => {
        console.log("Detalles de jugador:", detalles);
        setJugadores(detalles);
        window.totalJugadores = detalles.length;
        window.dispatchEvent(new CustomEvent('players-loaded', { detail: detalles.length }));
        setCargando(false);
      })
      .catch((errorPeticion) => {
        setError(errorPeticion.message);
        setCargando(false);
      });
  }, [])

  if (cargando) {
    return (
      <div className="list-loading-container">
        <div className="loading-spinner"></div>
        <h2 className="loading-text">Los jugadores están cargando</h2>
        <p className="loading-subtext">Conectando con la base de datos de jugadores élite...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="list-error-container">
        <div className="error-icon-wrapper">
          <span className="error-icon">⚠️</span>
        </div>
        <h2 className="error-text">NO SE PUDO CONECTAR A LA API: {error}</h2>
        <p className="error-subtext">Por favor, verifica tu conexión a internet e inténtalo de nuevo.</p>
        <button className="retry-button" onClick={() => window.location.reload()}>
          Reintentar Carga
        </button>
      </div>
    );
  }

  return (
    <div className="players-section">
      <div className="section-header">
        <h2 className="section-title">Sección de Jugadores</h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          Explora e interactúa con el listado completo de futbolistas disponibles en el sistema.
        </p>
      </div>
      <div className="players-grid">
        {jugadores.map((jugador) => (
          <JugadorCard key={jugador.id} jugador={jugador} />
        ))}
      </div>
    </div>
  );
}