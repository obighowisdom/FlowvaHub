"use client";

import { useState } from "react";
import { FaRegCalendar } from "react-icons/fa";
import { useDailyStreak } from "@/hooks/useDailyStreak";
import ClaimSuccessModal from "@/components/Modal/ClaimModal";

export default function DailyStreak() {
  const {
    streak,
    claimedDays,
    loading,
    error,
    claimDailyPoints,
    isTodayClaimed,
  } = useDailyStreak();

  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const claimedToday = isTodayClaimed();

  const handleClaim = async () => {
    setClaiming(true);
    setMessage("");

    const result = await claimDailyPoints();

    if (result.success) {
      setShowModal(true);
    } else {
      setMessage(`❌ ${result.error}`);
      setTimeout(() => setMessage(""), 3000);
    }

    setClaiming(false);
  };

  if (loading) {
    return (
      <div className="bg-gray-50 rounded-2xl shadow-sm lg:h-105 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div
      className="bg-gray-50 rounded-2xl shadow-sm transition-all duration-300 ease-out
        hover:shadow-lg hover:scale-[1.02] lg:h-105"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-6 bg-blue-50 w-full rounded-tl-2xl rounded-tr-2xl p-4">
        <div className="w-8 h-8 text-blue-400 flex items-center justify-center">
          <FaRegCalendar size={24} />
        </div>
        <h2 className="text-gray-700 font-semibold m-0">Daily Streak</h2>
      </div>

      {/* Streak Count */}
      <div className="text-4xl font-extrabold text-purple-600 p-4">
        {streak} {streak === 1 ? "day" : "days"}
      </div>

      {/* Days of Week */}
      <div className="flex justify-between mb-4 p-4">
        {days.map((day, index) => (
          <div
            key={index}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
              claimedDays.includes(day)
                ? "border-purple-600 text-gray-500 bg-gray-300 ring-2 ring-purple-700 shadow-lg"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mx-4 mb-4 p-2 rounded-lg text-sm text-center ${
            message.includes("Successfully")
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Error */}
      {error && !message && (
        <div className="mx-4 mb-4 p-2 bg-red-100 text-red-700 rounded-lg text-sm text-center">
          {error}
        </div>
      )}

      {/* Info Text */}
      <p className="text-center text-sm text-gray-600 lg:-mt-3">
        Check in daily to earn +5 points
      </p>

      {/* Claim Button */}
      <div className="p-4">
        <button
          onClick={handleClaim}
          disabled={claimedToday || claiming}
          className={`w-full py-3 rounded-full font-medium transition-all ${
            claimedToday || claiming
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-purple-600 text-white hover:bg-purple-700 active:scale-95"
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
            {claiming
              ? "Claiming..."
              : claimedToday
              ? "Claimed Today"
              : "Claim Points"}
          </span>
        </button>

        <ClaimSuccessModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          points={5}
        />
      </div>
    </div>
  );
}
