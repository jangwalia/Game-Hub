import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import GamesList from "./components/GamesList";
import GenreList from "./components/GenreList";
import PlatformSelector from "./components/PlatformSelect";
function App() {
  const [isDark, setIsDark] = useState(true);
  const [page, setPage] = useState(1);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<number | null>(null);
  const handleGenreSelect = (id: number) => {
    setSelectedGenre(id);
    setPage(1);
  };

  return (
    <>
      <Navbar dark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />
      <main className="flex p-4 flex-row justify-between">
        <GenreList
          resetPage={handleGenreSelect}
          selectedGenre={selectedGenre}
          onSelectedGenre={setSelectedGenre}
        />
        <div>
          <PlatformSelector
            selectedPlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
          />
          <GamesList
            selectedPlatform={selectedPlatform}
            page={page}
            onSelectPage={setPage}
            selectedGenre={selectedGenre}
          />
        </div>
      </main>
    </>
  );
}

export default App;
