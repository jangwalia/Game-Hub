import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  Star,
  Trophy,
  CalendarDays,
  Clock,
  ExternalLink,
} from "lucide-react";
import useGameDetails from "../hooks/useGameDetail";

function GameDetails() {
  const { id } = useParams();
  const { data: game, isLoading, error, refetch } = useGameDetails(id);

  if (!id) return <p>Invalid game ID.</p>;

  if (isLoading)
    return (
      <div className="max-w-6xl mx-auto p-6 animate-pulse">
        <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-28 bg-gray-200 dark:bg-gray-800 rounded-xl"
            />
          ))}
        </div>
      </div>
    );

  if (!game)
    return (
      <div className="text-center p-10">
        <p className="text-red-500">{error?.message || "Game not found"}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );

  const stats = [
    {
      label: "Rating",
      value: `${game.rating} / 5`,
      icon: Star,
      color: "text-yellow-500",
    },
    {
      label: "Metacritic",
      value: game.metacritic ?? "N/A",
      icon: Trophy,
      color: "text-green-500",
    },
    {
      label: "Released",
      value: game.released ?? "TBA",
      icon: CalendarDays,
      color: "text-blue-500",
    },
    {
      label: "Playtime",
      value: `${game.playtime} hrs`,
      icon: Clock,
      color: "text-purple-500",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8 text-foreground">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 mb-6
                   text-sm font-medium opacity-70
                   hover:opacity-100 transition-opacity"
      >
        <ArrowLeft size={20} />
        Back to Games
      </Link>

      {/* Hero Section */}
      <section
        className="relative h-72 md:h-[450px]
                          overflow-hidden rounded-2xl bg-zinc-900"
      >
        {game.background_image && (
          <img
            src={game.background_image}
            alt={game.name}
            className="w-full h-full object-cover"
          />
        )}

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 bg-linear-to-t
                        from-black/95 via-black/30 to-transparent"
        />

        {/* Game Title */}
        <div className="absolute bottom-0 left-0 p-6 md:p-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            {game.name}
          </h1>
        </div>
      </section>

      {/* Game Statistics */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-card border border-border
                       rounded-xl p-5 flex flex-col gap-2"
          >
            <Icon size={25} className={color} />

            <span className="text-sm opacity-60">{label}</span>

            <span className="text-lg md:text-xl font-bold">{value}</span>
          </div>
        ))}
      </section>

      {/* Description */}
      <section
        className="mt-8 bg-card border border-border
                          rounded-xl p-6 md:p-8"
      >
        <h2 className="text-2xl font-bold mb-4">About the Game</h2>

        <p className="leading-relaxed opacity-80 whitespace-pre-line">
          {game.description_raw || "Description unavailable."}
        </p>

        {game.website && /^https?:\/\//i.test(game.website) && (
          <a
            href={game.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6
                       bg-blue-600 hover:bg-blue-700
                       text-white px-5 py-3 rounded-lg
                       transition-colors"
          >
            Official Website
            <ExternalLink size={18} />
          </a>
        )}
      </section>
    </main>
  );
}

export default GameDetails;
