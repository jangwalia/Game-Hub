import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import LoadingSkeleton from "./LoadingSkeleton";
import type { GameQuery } from "../types/gameListType";
import ErrorMessage from "./ErrorMessage";

interface GameListProps {
  onSelectPage: (page: number) => void;
  gameQuery: GameQuery;
}

function GamesList({ onSelectPage, gameQuery }: GameListProps) {
  const {
    data,
    error,
    isLoading: loading,
    refetch: retry,
  } = useGames(gameQuery);
  const gameData = data?.results ?? [];
  const totalPages = Math.ceil((data?.count ?? 0) / 20);
  return (
    <div>
      <h1 className="text-4xl mt-4">Games</h1>
      <div
        className="w-60% mt-4 grid grid-cols-1 sm:grid-cols-2
                   lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {error && (
          <ErrorMessage onRetry={retry} message="Unable to load games." />
        )}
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
