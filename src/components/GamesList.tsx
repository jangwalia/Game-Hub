import useGames from "../hooks/useGames";

function GamesList() {
  const { gameData, error, loading } = useGames();
  return (
    <>
      {error && <p className="text-red-500">{error}</p>}
      <div>
        {gameData.map((game) => (
          <li key={game.id}>{game.name}</li>
        ))}
      </div>
    </>
  );
}

export default GamesList;
