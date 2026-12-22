import type { Genre } from "../types/gameListType";

interface GenreCardProps {
  genre: Genre;
  isSelected: boolean;
  onSelect: (id: number) => void;
}

function GenreListCard({ genre, isSelected, onSelect }: GenreCardProps) {
  return (
    <button
      type="button"
      disabled={isSelected}
      onClick={() => {
        onSelect(genre.id);
      }}
      className={`w-full flex items-center gap-3 p-2 rounded-lg
                  text-left text-foreground transition-colors duration-200
                  ${
                    isSelected
                      ? "bg-gray-200 dark:bg-gray-700 font-bold cursor-default"
                      : "bg-card cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
    >
      <img
        src={genre.image_background}
        alt={genre.name}
        className="w-11 h-11 object-cover rounded-lg shrink-0"
      />

      <span className="text-sm">{genre.name}</span>
    </button>
  );
}

export default GenreListCard;
