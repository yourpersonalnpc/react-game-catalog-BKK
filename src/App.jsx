import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  // TODO: dopracować układ strony (nagłówek, odstępy)

  return (
    <div className="container-fluid p-0">
      <header className="app-header">
        <h1 className="app-title">Game Catalog</h1>
      </header>
      <GameCatalog games={games} />
    </div>
  );
}

export default App;
