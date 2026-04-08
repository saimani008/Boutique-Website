export default function ProductLoading() {
  return (
    <div className="max-w-7xl mx-auto px-0 md:px-12 xl:px-24 py-0 md:py-16 w-full mb-20 md:mb-0 animate-pulse">
      <div className="flex flex-col md:grid md:grid-cols-12 gap-0 md:gap-12 lg:gap-16">

        {/* Gallery Loading Pulse */}
        <div className="md:col-span-7 flex flex-col">
          <div className="w-full aspect-3/4 max-h-[70vh] bg-gray-200 mb-4" />
          <div className="hidden md:flex gap-3">
            <div className="w-20 aspect-3/4 bg-gray-200" />
            <div className="w-20 aspect-3/4 bg-gray-200" />
            <div className="w-20 aspect-3/4 bg-gray-200" />
            <div className="w-20 aspect-3/4 bg-gray-200" />
          </div>
        </div>

        {/* Content Loading Pulse */}
        <div className="md:col-span-5 px-6 md:px-0 mt-8 md:mt-0 space-y-8">
          <div className="space-y-4">
            <div className="w-1/3 h-4 bg-gray-200 rounded-sm" />
            <div className="w-3/4 h-12 bg-gray-200 rounded-sm mt-4" />
            <div className="w-1/4 h-8 bg-gray-200 rounded-sm" />
          </div>

          <div className="space-y-2 mt-8">
            <div className="w-full h-3 bg-gray-200 rounded-sm" />
            <div className="w-full h-3 bg-gray-200 rounded-sm" />
            <div className="w-2/3 h-3 bg-gray-200 rounded-sm" />
          </div>

          <div className="w-full h-14 bg-gray-200 mt-8" />
        </div>
      </div>
    </div>
  );
}
