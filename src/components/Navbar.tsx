import { Gamepad2, Settings2 } from "lucide-react";
import SearchInput from "./SearchInput";
interface NavbarProps {
  toggleTheme: () => void;
  dark: boolean;
}
function Navbar({ toggleTheme, dark }: NavbarProps) {
  return (
    <nav className=" p-4 flex flex-row justify-between">
      <Gamepad2 size={48} />
      <SearchInput />
      <div>
        <p>{dark ? "Dark Mode" : "Light Mode"}</p>
        <Settings2 onClick={toggleTheme} className="cursor-pointer" size={32} />
      </div>
    </nav>
  );
}

export default Navbar;
