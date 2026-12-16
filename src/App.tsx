import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import GamesList from "./components/GamesList";
function App() {
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <>
      <Navbar dark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <GamesList />
      </main>
    </>
  );
}

export default App;
