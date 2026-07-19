import './JugadorCard.css'

export const JugadorCard = ({ jugador }) => {

  console.log("Datos que le llegaron a esta tarjeta:", jugador)

  return (
    <div>
      <h1>Jugador</h1>
      <div>
        <h3>Fotografía Jugador</h3>
        <img src={jugador.photoUrl} alt={jugador.name} />
      </div>
      <div>
        <h3>Nombre Jugador</h3>
        <div>{jugador.name}</div>
      </div>
      <div>
        <h3>Selección y Club Jugador</h3>
        <div>{jugador.nationalTeam}</div>
        <div>{jugador.currentClub}</div>
      </div>
      <div>
        <h3>Posición y número Jugador</h3>
        <div>{jugador.position}</div>
        <div>{jugador.number}</div>
      </div>
      <div>
        <h3>Edad y Fecha Nacimiento Jugador</h3>
        <div>{jugador.age}</div>
        <div>{jugador.birthDate}</div>
      </div>
    </div>
  );
}