import './JugadorCard.css'

export const JugadorCard = ({ jugador }) => {

  console.log("Datos que le llegaron a esta tarjeta:", jugador)

  return (
    <div className="jugador-card">
      <h1 className="jugador-card-title">JUGADOR</h1>
      
      <div className="jugador-foto-sec">
        <h3 className="jugador-label">Fotografía Jugador</h3>
        <div className="jugador-img-container">
          <img src={jugador.photoUrl} alt={jugador.name} className="jugador-img" />
          <div className="jugador-number-overlay">#{jugador.number}</div>
        </div>
      </div>
      
      <div className="jugador-nombre-sec">
        <h3 className="jugador-label">Nombre Jugador</h3>
        <div className="jugador-nombre">{jugador.name}</div>
      </div>
      
      <div className="jugador-club-sec">
        <h3 className="jugador-label">Selección y Club Jugador</h3>
        <div className="jugador-val-group">
          <div className="jugador-val jugador-seleccion">
            <span className="info-icon">🌎</span> {jugador.nationalTeam}
          </div>
          <div className="jugador-val jugador-club">
            <span className="info-icon">🏢</span> {jugador.currentClub}
          </div>
        </div>
      </div>
      
      <div className="jugador-pos-sec">
        <h3 className="jugador-label">Posición y número Jugador</h3>
        <div className="jugador-val-group">
          <div className="jugador-val jugador-posicion">
            <span className="info-icon">🏃</span> {jugador.position}
          </div>
          <div className="jugador-val jugador-numero">
            <span className="info-icon">🔢</span> Dorsal {jugador.number}
          </div>
        </div>
      </div>
      
      <div className="jugador-edad-sec">
        <h3 className="jugador-label">Edad y Fecha Nacimiento Jugador</h3>
        <div className="jugador-val-group">
          <div className="jugador-val jugador-edad">
            <span className="info-icon">🎂</span> {jugador.age} años
          </div>
          <div className="jugador-val jugador-nacimiento">
            <span className="info-icon">📅</span> {jugador.birthDate}
          </div>
        </div>
      </div>
    </div>
  );
}