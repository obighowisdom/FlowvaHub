"use client";
import { useEffect, useState } from "react";
import EarnPoints from "@/components/Points/Earn";
import RedeemRewards from "@/components/Points/MyReward";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const RewardsPage = () => {
  const [activeTab, setActiveTab] = useState("earn");
  

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        window.location.replace("/login");
      } 
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <p className="text-sm lg:text-sm block lg:hidden text-gray-600 -mt-4 mb-4 font-medium">
        Earn points, unlock rewards, and celebrate your progress!
      </p>
      <div className="relative flex gap-8">
        <button
          onClick={() => setActiveTab("earn")}
          className={`pb-3 px-2 text-sm font-medium cursor-pointer transition-colors hover:bg-purple-100 p-4 rounded-tl-md rounded-tr-md ${
            activeTab === "earn"
              ? "text-purple-600 bg-purple-100 p-4"
              : "text-gray-500"
          }`}
        >
          Earn Points
        </button>
        <button
          onClick={() => setActiveTab("redeem")}
          className={`pb-3 px-2 text-xs lg:text-sm cursor-pointer font-medium transition-colors hover:bg-purple-100 p-4 rounded-tl-md rounded-tr-md ${
            activeTab === "redeem"
              ? "text-purple-600 bg-purple-100 p-4 "
              : "text-gray-500"
          }`}
        >
          Redeem Rewards
        </button>
        <div
          className={`absolute bottom-0 h-0.5 bg-purple-600 transition-all duration-300 ease-in-out ${
            activeTab === "earn" ? "left-0 w-22" : "left-30 w-32"
          }`}
        />
      </div>
      <div className="mt-6">
        {activeTab === "earn" && (
          <div className="space-y-4 animate-fadeIn">
            <EarnPoints />
          </div>
        )}

        {activeTab === "redeem" && (
          <div className="space-y-4 animate-fadeIn">
            <RedeemRewards />
          </div>
        )}
      </div>
    </div>
  );
};

export default RewardsPage;
