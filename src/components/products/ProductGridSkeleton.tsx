export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-4">
          <div className="w-full aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-1/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded animate-pulse mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
