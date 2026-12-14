import {useState} from 'react'
import GameCard from "./GameCard.jsx"
import SearchBar from "./SearchBar.jsx"

function GameCatalog({ games }) {

  const[filteredContent, setFilteredContent] = useState(games)
  
  function onSearchChanged(sieve){
    if (sieve==""){
      setFilteredContent(games)
    }else{
      setFilteredContent(
        games.filter(game=>
          game.title.toLowerCase().includes(sieve.toLowerCase())
        )
      )
    }
  }
return (
<>
<div className="row">
  <div id="lewak" className="col-2"></div>
  <div className="game-catalog col-8">
    <SearchBar onSearchChange={onSearchChanged} />
    <div className="row game-list g-4">
      {filteredContent.map((game) => (
        <div key={game.id} className="col-12 col-md-6 col-lg-4">
          <GameCard game={game} />
        </div>
      ))}
    </div>
  </div>
  <div id="prawak" className="col-2"></div>
</div>
        <footer>
    
  </footer>
  </>
);
}
export default GameCatalog;
