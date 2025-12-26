import { FaBell } from "react-icons/fa";


const Topbar = () => {
  return (
    <header className="bg-white sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Page Title */}
        <div className="flex-1 ml-12 lg:ml-0">
          <h1 className="text-xl lg:text-2xl font-medium text-gray-900 mt-3">Rewards Hub</h1>
          <p className="text-xs lg:text-sm hidden lg:block text-gray-600 mt-0.5 font-medium">
            Earn points, unlock rewards, and celebrate your progress!
          </p>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-full hover:text-purple-700 bg-gray-200 hover:bg-purple-200 transition-colors">
          <FaBell size={18}/>
          <span className="absolute top-1 right-1 ml-2 -mt-2 w-3 h-3 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>
      </div>
    </header>
  );
};
export default Topbar;
