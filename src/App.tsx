import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
function App() {
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <>
      <Navbar dark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />
    </>
  );
}

export default App;
