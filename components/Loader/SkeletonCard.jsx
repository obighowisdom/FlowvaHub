export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 relative overflow-hidden">
      {/* Glimmer effect overlay */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white to-transparent opacity-40"></div>
      
      {/* Header skeleton */}
      <div className="flex items-center gap-3 mb-6">
      
        <div className="flex justify-between flex-col lg:flex-row gap-4">
          <div className="lg:h-80 lg:w-80 h-40  bg-gray-200 rounded mb-2"></div>
          <div className="lg:h-80 lg:w-80 h-40  bg-gray-200 rounded mb-2"></div>
          <div className="lg:h-80 lg:w-80 h-40 bg-gray-200 rounded mb-2"></div>
          
        </div>
      </div>

      

      <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}

// Multiple skeleton variations
// export function SkeletonDailyStreak() {
//   return (
//     <div className="bg-gray-50 rounded-2xl shadow-sm relative overflow-hidden">
//       {/* Glimmer effect */}
//       <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>
      
//       {/* Header */}
//       <div className="flex items-center gap-2 bg-blue-50 p-4 rounded-tl-2xl rounded-tr-2xl">
//         <div className="w-8 h-8 bg-gray-200 rounded"></div>
//         <div className="h-4 bg-gray-200 rounded w-28"></div>
//       </div>

//       {/* Streak count */}
//       <div className="p-4">
//         <div className="h-10 bg-gray-200 rounded w-32 mb-4"></div>

//         {/* Days circles */}
//         <div className="flex justify-between mb-4">
//           {[1, 2, 3, 4, 5, 6, 7].map((i) => (
//             <div key={i} className="w-9 h-9 bg-gray-200 rounded-full"></div>
//           ))}
//         </div>

//         {/* Text */}
//         <div className="h-3 bg-gray-200 rounded w-48 mx-auto mb-4"></div>

//         {/* Button */}
//         <div className="h-12 bg-gray-200 rounded-full"></div>
//       </div>

//       <style jsx>{`
//         @keyframes shimmer {
//           100% {
//             transform: translateX(100%);
//           }
//         }
//         .animate-shimmer {
//           animation: shimmer 2s infinite;
//         }
//       `}</style>
//     </div>
//   );
// }

// export function SkeletonRewardCard() {
//   return (
//     <div className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden">
//       {/* Glimmer effect */}
//       <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>
      
//       {/* Icon */}
//       <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>

//       {/* Title */}
//       <div className="h-5 bg-gray-200 rounded w-3/4 mx-auto mb-3"></div>

//       {/* Description */}
//       <div className="space-y-2 mb-4">
//         <div className="h-3 bg-gray-200 rounded w-full"></div>
//         <div className="h-3 bg-gray-200 rounded w-5/6 mx-auto"></div>
//       </div>

//       {/* Points */}
//       <div className="flex justify-center gap-2 mb-4">
//         <div className="w-5 h-5 bg-gray-200 rounded"></div>
//         <div className="h-4 bg-gray-200 rounded w-20"></div>
//       </div>

//       {/* Button */}
//       <div className="h-10 bg-gray-200 rounded-lg"></div>

//       <style jsx>{`
//         @keyframes shimmer {
//           100% {
//             transform: translateX(100%);
//           }
//         }
//         .animate-shimmer {
//           animation: shimmer 2s infinite;
//         }
//       `}</style>
//     </div>
//   );
// }

// Demo showing all variants
// function Demo() {
//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <div className="max-w-6xl mx-auto space-y-8">
//         <div>
//           <h2 className="text-2xl font-bold mb-4">Generic Skeleton Card</h2>
//           <SkeletonCard />
//         </div>

//         <div>
//           <h2 className="text-2xl font-bold mb-4">Daily Streak Skeleton</h2>
//           <div className="max-w-md">
//             <SkeletonDailyStreak />
//           </div>
//         </div>

//         <div>
//           <h2 className="text-2xl font-bold mb-4">Reward Card Skeleton</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <SkeletonRewardCard />
//             <SkeletonRewardCard />
//             <SkeletonRewardCard />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }