export default function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
      {[...Array(5)].map((_, i) => (
        <div key={i} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
          <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-2/3" />
        </div>
      ))}
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mt-6" />
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex gap-4 px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/6" />
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/4" />
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/6" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/5" />
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}
