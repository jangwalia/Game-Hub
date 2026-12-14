import { Gamepad2 } from "lucide-react";
import SearchInput from "./SearchInput";
function Navbar() {
  return (
    <nav className="bg-gray-700 text-white p-4 flex flex-row justify-between">
      <Gamepad2 size={48} />
      <SearchInput />
    </nav>
  );
}

export default Navbar;
