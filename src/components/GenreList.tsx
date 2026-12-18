import useGenre from "../hooks/useGenre";

function GenreList() {
  const { genreData, error, loading } = useGenre();
  return (
    <div className="w-35%">
      <h1 className="text-2xl">Genres</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div>
        {loading ? (
          <p>loading...</p>
        ) : (
          genreData.map((genre) => <p>{genre.name}</p>)
        )}
      </div>
    </div>
  );
}

export default GenreList;
