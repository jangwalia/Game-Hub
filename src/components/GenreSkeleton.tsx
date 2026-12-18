function GenreSkeleton() {
  return (
    <div
      aria-hidden="true"
      className=" flex items-center gap-3 p-2 rounded-lg
                 bg-card animate-pulse"
    >
      <div
        className="w-11 h-11 rounded-lg shrink-0
                      bg-gray-300 dark:bg-gray-700"
      />

      <div
        className="w-24 h-4 rounded
                      bg-gray-300 dark:bg-gray-700"
      />
    </div>
  );
}

export default GenreSkeleton;
