import {useState} from 'react'

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const[descActive, setDescActive] = useState(true)

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary" id="przycisko" onClick={()=>setDescActive(!descActive)}>Szczegóły</button>
        {descActive?
        <>
        <p className="game-card-genre">{game.genre}</p>
        <p className="game-card-price">Cena: {game.price} zł</p>
        <img src={game.image} className="game-card-image"></img>
        </>
        :
        <p className="game-card-description">{game.description}</p>
        }
      </div>
    </div>
  );
}

export default GameCard;
