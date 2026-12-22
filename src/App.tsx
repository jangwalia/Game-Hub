import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import GamesList from "./components/GamesList";
import GenreList from "./components/GenreList";
import PlatformSelector from "./components/PlatformSelect";
import SortGames from "./components/SortGames";
import type { GameQuery } from "./types/gameListType";

function App() {
  const [isDark, setIsDark] = useState(true);
  const [gameQuery, setGameQuery] = useState<GameQuery>({
    page: 1,
    platform: null,
    genreId: null,
    sortOrder: "",
    searchText: "",
  });
  const handleGenreSelect = (id: number) => {
    setGameQuery((prev) => ({
      ...prev,
      genreId: id,
      page: 1,
    }));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // handle page change
  const handlePageChange = (page: number) => {
    setGameQuery((prev) => ({
      ...prev,
      page,
    }));
  };
  // search Game handle
  const handleSearchGame = (game: string) => {
    setGameQuery((prev) => ({
      ...prev,
      searchText: game,
      page: 1,
    }));
  };
  // handle Genre Handle
  const handleGenreChange = (genreId: number | null) => {
    setGameQuery((prev) => ({
      ...prev,
      genreId,
      page: 1,
    }));
  };

  // handle platform change
  const handlePlatformChange = (id: number | null) => {
    setGameQuery((prev) => ({
      ...prev,
      platform: id,
      page: 1,
    }));
  };

  // handle sort change
  const handleSortChange = (sortText: string) => {
    setGameQuery((prev) => ({
      ...prev,
      sortOrder: sortText,
      page: 1,
    }));
  };

  return (
    <>
      <Navbar
        search={gameQuery.searchText}
        onSearchChange={handleSearchGame}
        dark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main className="flex p-4 flex-row justify-between">
        <GenreList
          resetPage={handleGenreSelect}
          selectedGenre={gameQuery.genreId}
          onSelectedGenre={handleGenreChange}
        />
        <div>
          <div className="flex flex-row gap-4">
            <PlatformSelector
              selectedPlatform={gameQuery.platform}
              onPlatformChange={handlePlatformChange}
            />
            <SortGames
              selectedSort={gameQuery.sortOrder}
              onSortChange={handleSortChange}
            />
          </div>
          <GamesList
            selectedPlatform={gameQuery.platform}
            page={gameQuery.page}
            onSelectPage={handlePageChange}
            selectedGenre={gameQuery.genreId}
            selectedSort={gameQuery.sortOrder}
            searchGame={gameQuery.searchText}
          />
        </div>
      </main>
    </>
  );
}

export default App;
