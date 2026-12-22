import { Search } from "lucide-react";

interface NavbarProps {
  search: string;
  onSearchChange: (item: string) => void;
}

function SearchInput({ search, onSearchChange }: NavbarProps) {
  return (
    <div className="relative basis-2/3">
      <Search
        className="absolute left-3 top-6 
                         -translate-y-1/2 w-5 h-5 
                         text-gray-400"
      />

      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        type="text"
        placeholder="Search products..."
        className="w-full border border-gray-300 
                   rounded-lg py-2 pl-10 pr-4 
                   focus:outline-none 
                   focus:border-blue-500"
      />
    </div>
  );
}

export default SearchInput;
