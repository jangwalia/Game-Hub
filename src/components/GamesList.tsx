import { useState } from "react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import LoadingSkeleton from "./LoadingSkeleton";

interface GameListProps {
  selectedGenre: number | null;
}

function GamesList({ selectedGenre }: GameListProps) {
  const [page, setPage] = useState(1);
  const { gameData, error, loading, totalPages } = useGames(
    page,
    selectedGenre,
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
          disabled={page === 1 || loading}
          onClick={() => setPage((prev) => prev - 1)}
          className="bg-card border border-border rounded-lg
                     px-4 py-2 cursor-pointer
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => setPage((prev) => prev + 1)}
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
