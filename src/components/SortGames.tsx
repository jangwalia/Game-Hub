interface SortGamesProps {
  selectedSort: string;
  onSortChange: (sortOrder: string) => void;
}

const sortOptions = [
  { value: "", label: "Relevance" },
  { value: "name", label: "Name" },
  { value: "-released", label: "Release Date" },
  { value: "-added", label: "Popularity" },
  { value: "-rating", label: "Average Rating" },
  { value: "-metacritic", label: "Metacritic Score" },
];

function SortGames({ selectedSort, onSortChange }: SortGamesProps) {
  return (
    <select
      aria-label="Sort games"
      value={selectedSort}
      onChange={(event) => onSortChange(event.target.value)}
      className="bg-card text-foreground border border-border
                 rounded-lg px-4 py-2.5 text-sm font-medium
                 cursor-pointer focus:outline-none
                 focus:ring-2 focus:ring-blue-500"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          Order by: {option.label}
        </option>
      ))}
    </select>
  );
}

export default SortGames;
