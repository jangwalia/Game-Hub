import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import GamesList from "./components/GamesList";
import GenreList from "./components/GenreList";
import PlatformSelector from "./components/PlatformSelect";
import SortGames from "./components/SortGames";
function App() {
  const [isDark, setIsDark] = useState(true);
  const [page, setPage] = useState(1);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<number | null>(null);
  const [selectedSort, setSelectSort] = useState("");
  const [search, setSearch] = useState("");
  const handleGenreSelect = (id: number) => {
    setSelectedGenre(id);
    setPage(1);
  };

  return (
    <>
      <Navbar
        search={search}
        onSearchChange={setSearch}
        dark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main className="flex p-4 flex-row justify-between">
        <GenreList
          resetPage={handleGenreSelect}
          selectedGenre={selectedGenre}
          onSelectedGenre={setSelectedGenre}
        />
        <div>
          <div className="flex flex-row gap-4">
            <PlatformSelector
              selectedPlatform={selectedPlatform}
              onPlatformChange={setSelectedPlatform}
            />
            <SortGames
              selectedSort={selectedSort}
              onSortChange={setSelectSort}
            />
          </div>
          <GamesList
            selectedPlatform={selectedPlatform}
            page={page}
            onSelectPage={setPage}
            selectedGenre={selectedGenre}
            selectedSort={selectedSort}
            searchGame={search}
          />
        </div>
      </main>
    </>
  );
}

export default App;
