export default function RewardCard({ icon, title, description, points, status }) {
  return (
    
      <div className="flex flex-col lg:w-75 justify-center transition-transform duration-300 ease-out
         hover:-translate-y-1 hover:shadow-2xl items-center gap-4 shadow-lg py-4 px-3">
        <div className=" p-3 rounded-lg bg-gray-100">
          {icon}
        </div>
        <h3 className="font-bold text-gray-800">{title}</h3>
        <p className="text-[14px] leading-6 text-center text-gray-400 font-medium"> {description}</p>
        <div className="flex gap-2 items-center">
            <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <p className="text-purple-700 font-semibold text-sm"> {points} pts</p>

        </div>

        <button disabled className="w-full rounded-lg py-2 bg-gray-300 text-white font-semibold cursor-not-allowed">{status}</button>
      </div>
    
  );
}