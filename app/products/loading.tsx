export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-16 w-full flex flex-col md:flex-row gap-12">
      <div className="w-full md:w-64 shrink-0 space-y-6 hidden md:block">
        <div className="h-8 animate-shimmer w-1/2 rounded" />
        <div className="h-4 animate-shimmer w-3/4 rounded" />
        <div className="h-4 animate-shimmer w-2/3 rounded" />
      </div>
      <div className="flex-1">
        <div className="h-10 animate-shimmer w-48 mb-8 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-3/4 animate-shimmer w-full rounded" />
              <div className="h-5 animate-shimmer w-3/4 rounded" />
              <div className="h-4 animate-shimmer w-1/4 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
