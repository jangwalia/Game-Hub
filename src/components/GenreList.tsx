import useGenre from "../hooks/useGenre";
import GenreListCard from "./GenreListCard";
import GenreSkeleton from "./GenreSkeleton";

function GenreList() {
  const { genreData, error, loading } = useGenre();
  return (
    <div className="w-35%">
      <h1 className="text-4xl">Genres</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="mt-4">
        {loading
          ? Array.from({ length: 10 }, (_, index) => (
              <GenreSkeleton key={index} />
            ))
          : genreData.map((genre) => <GenreListCard genre={genre} />)}
      </div>
    </div>
  );
}

export default GenreList;
