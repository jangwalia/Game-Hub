import useGenre from "../hooks/useGenre";
import GenreListCard from "./GenreListCard";
import GenreSkeleton from "./GenreSkeleton";

interface GenreListProps {
  selectedGenre: number | null;
  onSelectedGenre: (genreId: number | null) => void;
  resetPage: (id: number) => void;
}

function GenreList({
  selectedGenre,
  onSelectedGenre,
  resetPage,
}: GenreListProps) {
  const { genreData, error, loading } = useGenre();
  return (
    <div className="hidden md:block md:w-35%">
      <h1 className="text-4xl">Genres</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="mt-4">
        {loading
          ? Array.from({ length: 10 }, (_, index) => (
              <GenreSkeleton key={index} />
            ))
          : genreData.map((genre) => (
              <GenreListCard
                resetPage={resetPage}
                key={genre.id}
                genre={genre}
                isSelected={selectedGenre === genre.id}
                onSelect={() => onSelectedGenre(genre.id)}
              />
            ))}
      </div>
    </div>
  );
}

export default GenreList;
