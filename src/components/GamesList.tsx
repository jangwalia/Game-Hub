import useGames from "../hooks/useGames";

function GamesList() {
  const { gameData } = useGames();
  return (
    <ul>
      {gameData.map((game) => (
        <li key={game.id}>{game.name}</li>
      ))}
    </ul>
  );
}

export default GamesList;
