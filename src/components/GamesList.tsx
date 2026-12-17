import useGames from "../hooks/useGames";
import GameCard from "./GameCard";

function GamesList() {
  const { gameData, error, loading } = useGames();
  return (
    <>
      {error && <p className="text-red-500">{error}</p>}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 
                lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {gameData.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </>
  );
}

export default GamesList;
