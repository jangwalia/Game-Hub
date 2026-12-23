import usePlatforms from "../hooks/usePlatforms";

interface PlatformProps {
  selectedPlatform: number | null;
  onPlatformChange: (id: number | null) => void;
}

function PlatformSelector({
  selectedPlatform,
  onPlatformChange,
}: PlatformProps) {
  const { data: platforms = [], error, isLoading: loading } = usePlatforms();

  if (error) return <p className="text-red-500">{error.message}</p>;

  return (
    <select
      onChange={(event) =>
        onPlatformChange(
          event.target.value === "" ? null : Number(event.target.value),
        )
      }
      value={selectedPlatform ?? ""}
      aria-label="Gaming platform"
      disabled={loading}
      className="bg-card text-foreground border border-border
                 rounded-lg px-4 py-2.5 text-sm font-medium
                 cursor-pointer focus:outline-none
                 focus:ring-2 focus:ring-blue-500
                 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <option value="">
        {loading ? "Loading platforms..." : "All Platforms"}
      </option>

      {platforms.map((platform) => (
        <option key={platform.id} value={platform.id}>
          {platform.name}
        </option>
      ))}
    </select>
  );
}

export default PlatformSelector;
