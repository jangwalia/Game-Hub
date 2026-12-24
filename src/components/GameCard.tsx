import type { Game } from "../types/gameListType";
import { Star } from "lucide-react";
import defaultImage from "../assets/default.jpg";
import { Link } from "react-router";

interface GameCardProps {
  game: Game;
}

function GameCard({ game }: GameCardProps) {
  return (
    <Link to={`/games/${game.id}`} className="block">
      <div
        className="w-full max-w-[280px] bg-card text-foreground rounded-xl
                    overflow-hidden border border-border
                    shadow-md cursor-pointer transition-all
                    duration-300 hover:shadow-xl hover:-translate-y-1"
      >
        <img
          src={game.background_image || defaultImage}
          alt={game.name}
          className="w-full aspect-video object-cover"
        />

        <div className="p-4 space-y-3">
          {/* Platforms and Metacritic */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2 text-sm opacity-70">
              {game.parent_platforms?.map(({ platform }) => (
                <span key={platform.slug}>{platform.name}</span>
              ))}
            </div>

            <span
              className="bg-green-500/15 text-green-600 
                           dark:text-green-400 font-semibold 
                           px-2 py-1 rounded-md text-sm"
            >
              {game.metacritic ?? "N/A"}
            </span>
          </div>

          <h2 className="text-xl font-bold">{game.name}</h2>

          <div className="flex flex-wrap gap-2">
            {game.genres?.map((genre) => (
              <span
                key={genre.name}
                className="bg-gray-500/15 rounded-full 
                         px-3 py-1 text-xs font-medium"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>{game.rating} / 5</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default GameCard;
