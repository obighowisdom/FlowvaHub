"use client";
import { useEffect, useState } from "react";
import RewardCard from "@/components/Card";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import CardSkeleton from '@/components/Loader/CardLoader'

export default function RewardsFilterTabs() {
  const [activeTab, setActiveTab] = useState("all");
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const {
    data: items,
    loading,
    error,
  } = useSupabaseQuery("items", {
    orderBy: "created_at",
    ascending: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Calculate counts based on status
  const getCounts = () => {
    if (!items) return { all: 0, unlocked: 0, locked: 0, coming: 0 };

    return {
      all: items.length,
      unlocked: items.filter(
        (item) => item.status?.toLowerCase() === "unlocked"
      ).length,
      locked: items.filter((item) => item.status?.toLowerCase() === "locked")
        .length,
      coming: items.filter(
        (item) => item.status?.toLowerCase() === "coming soon"
      ).length,
    };
  };

  const counts = getCounts();

  const tabs = [
    { id: "all", label: "All Rewards", count: counts.all },
    { id: "unlocked", label: "Unlocked", count: counts.unlocked },
    { id: "locked", label: "Locked", count: counts.locked },
    { id: "coming", label: "Coming Soon", count: counts.coming },
  ];

  const getTabPosition = () => {
    const index = tabs.findIndex((tab) => tab.id === activeTab);
    const positions = [
      { left: "0px", width: "120px" },
      { left: "138px", width: "104px" },
      { left: "258px", width: "92px" },
      { left: "366px", width: "132px" },
    ];
    return positions[index];
  };

  if (loading) return <div><CardSkeleton /> </div>;
  if (error) return <div>Error: {error}</div>;
  if (!items || items.length === 0) return <div>No items found</div>;
  return (
    <div className=" my-6 ">
      {/* Tabs Header */}
      <div className="relative flex gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 pt-3 hover:text-purple-600 hover:bg-purple-100 rounded-tl-md rounded-tr-md px-2 text-sm  cursor-pointer font-medium transition-colors flex items-center gap-2 ${
              activeTab === tab.id
                ? "text-purple-600 bg-purple-100"
                : "text-gray-500"
            }`}
          >
            {tab.label}
            <span
              className={`text-xs text-blue-900 px-2 py-0.5 rounded-full bg-gray-200 ${
                activeTab === tab.id
                  ? "text-purple-600 bg-purple-100 p-4 rounded-md"
                  : "bg-gray-100 text-gray-100"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}

        {/* Animated Bottom Border */}
        <div
          className={`absolute bottom-0 h-0.5 bg-purple-600 ${
            isInitialLoad
              ? "animate-slideIn"
              : "transition-all duration-300 ease-in-out"
          }`}
          style={getTabPosition()}
        />
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "all" && items.length > 0 && (
          <div className="flex flex-wrap gap-4 flex-col lg:flex-row w-full">
            {items.map((item) => (
              <RewardCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                description={item.description}
                points={item.points}
                status={item.status}
              />
            ))}
          </div>
        )}

        {activeTab === "unlocked" && <div className=""></div>}

        {activeTab === "locked" && (
          <div className="flex flex-wrap gap-4 flex-col lg:flex-row w-full">
            {items.map((item) => {
              if (item.status === "Locked") {
                return (
                  <RewardCard
                    key={item.id}
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                    points={item.points}
                    status={item.status}
                  />
                );
              }
            })}
          </div>
        )}

        {activeTab === "coming" && (
          
            <div className="flex flex-wrap gap-4 flex-col lg:flex-row w-full">
              {items.map((item) => {
                if (item.status === "Coming Soon") {
                  return (
                    <RewardCard
                      key={item.id}
                      icon={item.icon}
                      title={item.title}
                      description={item.description}
                      points={item.points}
                      status={item.status}
                    />
                  );
                }
              })}
            
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            left: 0;
            width: 0;
          }
          to {
            left: 0px;
            width: 120px;
          }
        }
        .animate-slideIn {
          animation: slideIn 1s ease-in-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.1s ease-in-out;
        }
      `}</style>
    </div>
  );
}
