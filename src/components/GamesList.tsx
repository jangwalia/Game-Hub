import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import LoadingSkeleton from "./LoadingSkeleton";
import type { GameQuery } from "../types/gameListType";

interface GameListProps {
  onSelectPage: (page: number) => void;
  gameQuery: GameQuery;
}

function GamesList({ onSelectPage, gameQuery }: GameListProps) {
  const { gameData, error, loading, totalPages } = useGames(
    gameQuery.page,
    gameQuery.genreId,
    gameQuery.platform,
    gameQuery.sortOrder,
    gameQuery.searchText,
  );

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      <h1 className="text-4xl">Games</h1>
      <div
        className="w-60% mt-4 grid grid-cols-1 sm:grid-cols-2
                   lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {loading
          ? Array.from({ length: 20 }, (_, index) => (
              <LoadingSkeleton key={index} />
            ))
          : gameData.map((game) => <GameCard key={game.id} game={game} />)}
      </div>

      <div className="flex justify-center items-center gap-4 my-6">
        <button
          disabled={gameQuery.page === 1 || loading}
          onClick={() => onSelectPage(gameQuery.page - 1)}
          className="bg-card border border-border rounded-lg
                     px-4 py-2 cursor-pointer
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <span>
          Page {gameQuery.page} of {totalPages}
        </span>

        <button
          disabled={gameQuery.page >= totalPages || loading}
          onClick={() => onSelectPage(gameQuery.page + 1)}
          className="bg-card border border-border rounded-lg
                     px-4 py-2 cursor-pointer
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default GamesList;
