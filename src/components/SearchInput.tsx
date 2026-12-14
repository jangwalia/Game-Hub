import { Search } from "lucide-react";

function SearchInput() {
  return (
    <div className="relative basis-2/3">
      <Search
        className="absolute left-3 top-1/2 
                         -translate-y-1/2 w-5 h-5 
                         text-gray-400"
      />

      <input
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
