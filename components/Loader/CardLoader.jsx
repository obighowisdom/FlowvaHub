export default function CardSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="flex flex-col lg:w-82.5 justify-center items-center gap-4 shadow-lg py-4 px-3 animate-pulse"
        >
          {/* Icon skeleton */}
          <div className="p-3 rounded-lg bg-gray-200 w-16 h-16"></div>

          {/* Title skeleton */}
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>

          {/* Description skeleton - multiple lines */}
          <div className="w-full space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto"></div>
          </div>

          {/* Points skeleton */}
          <div className="flex gap-2 items-center">
            <div className="w-5 h-5 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </div>

          {/* Button skeleton */}
          <div className="w-full h-10 bg-gray-200 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
}