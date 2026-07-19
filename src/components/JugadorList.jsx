import { useEffect, useState } from "react"
import { JugadorCard } from "./JugadorCard"

const URL_API = "https://jugadores.up.railway.app/players";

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
        const peticiones =data.data.map((jugador) => {
          return Promise.resolve(jugador);
        });

        return Promise.all(peticiones);
      })
      .then((detalles) => {
        console.log("Detalles de jugador:", detalles);
        setJugadores(detalles);
        setCargando(false);
      })
      .catch((errorPeticion) => {
        setError(errorPeticion.message);
        setCargando(false);
      });
  }, [])

  if (cargando) {
    return (
      <div>
        <h1>Los jugadores están cargando</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>NO SE PUDO CONECTAR A LA API: {error}</h1>
      </div>
    );
  }

  return (
    <div>
      <h1>Sección de Jugadores</h1>
      <div>
        {jugadores.map((jugador) => (
          <JugadorCard key={jugador.id} jugador={jugador} />
        ))}
      </div>
    </div>
  );
}