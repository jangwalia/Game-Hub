function LoadingSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-64 bg-card border border-border rounded-xl
                 overflow-hidden animate-pulse shadow-md"
    >
      <div className="w-full aspect-video bg-gray-300 dark:bg-gray-700" />

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-5 h-5 bg-gray-300 dark:bg-gray-700 rounded" />
            <div className="w-5 h-5 bg-gray-300 dark:bg-gray-700 rounded" />
          </div>

          <div className="w-8 h-6 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>

        <div className="w-3/4 h-6 bg-gray-300 dark:bg-gray-700 rounded" />

        <div className="flex gap-2">
          <div className="w-16 h-5 bg-gray-300 dark:bg-gray-700 rounded-full" />
          <div className="w-12 h-5 bg-gray-300 dark:bg-gray-700 rounded-full" />
        </div>

        <div className="w-16 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
    </div>
  );
}

export default LoadingSkeleton;
