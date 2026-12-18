import type { Genre } from "../types/gameListType";

interface GenreCardProps {
  genre: Genre;
}

function GenreListCard({ genre }: GenreCardProps) {
  return (
    <div
      className="flex items-center gap-3 p-2 rounded-lg
                 bg-card text-foreground cursor-pointer
                 transition-colors duration-200
                 hover:bg-gray-200 dark:hover:bg-gray-700"
    >
      <img
        src={genre.image_background}
        alt={genre.name}
        className="w-11 h-11 object-cover rounded-lg shrink-0"
      />

      <span className="text-sm font-medium">{genre.name}</span>
    </div>
  );
}

export default GenreListCard;
