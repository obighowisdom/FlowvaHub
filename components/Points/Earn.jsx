"use client";
import { useState } from "react";
import SectionTitle from "@/components/Title";
import { PiMedalFill } from "react-icons/pi";
import { FaRegCalendar } from "react-icons/fa";
import { FaGift } from "react-icons/fa6";
import { FaUserPlus } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { RxCopy } from "react-icons/rx";
import { MdDone } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import SpinningCoin from "@/components/Loader/Spinner";
import Image from "next/image";
import Link from "next/link";
import DailyStreak from "@/components/DailyStreak";
import { usePointBalance } from "@/hooks/usePointBalance";
import SkeletonCard from "@/components/Loader/SkeletonCard";

export default function EarnPoints() {
  const [active, setActive] = useState(false);
  const [copy, setCopy] = useState(false);
  const { balance, loading } = usePointBalance();

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
    setCopy(true);
  }

  const text = "https://app.flowvahub.com/signup/?ref=wisdo4377";

  const currentPoints = balance.toLocaleString();
  const totalPoints = 5000;
  return (
    <div className="">
      <SectionTitle title="Your Rewards Journey" />

      {loading ? (
        <SkeletonCard />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4 ">
          <div
            className="bg-gray-50 rounded-2xl shadow-sm transition-all duration-300 ease-out
            hover:shadow-lg hover:scale-[1.02]  lg:h-105"
          >
            <div className="flex items-center gap-2 mb-6 bg-blue-50 w-full rounded-tl-2xl rounded-tr-2xl p-4">
              <div className="w-8 h-8 text-purple-700 flex items-center justify-center">
                <PiMedalFill size={24} />
              </div>
              <h2 className="text-gray-900 font-semibold">Points Balance</h2>
            </div>

            <div className="flex items-center justify-between mb-6 p-4">
              <div className="text-4xl font-extrabold text-purple-600">
                {currentPoints}
              </div>
              <div className="relative inline-block coin-container">
                <SpinningCoin />
                {/* Glimmer effect - appears when coin faces front */}
              </div>
            </div>

            <div className="space-y-3 p-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">
                  Progress to{" "}
                  <span className="font-semibold text-gray-800">
                    $5 Gift Card
                  </span>
                </span>
                <span className="font-semibold text-gray-800">
                  {currentPoints}/{totalPoints}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="h-2 rounded-full transition-all duration-300" />
              </div>
              <div className="flex items-start gap-2 pt-2">
                <span className="text-sm">🚀</span>
                <p className="text-[12px] text-gray-600">
                  Just getting started — keep earning points!
                </p>
              </div>
            </div>
          </div>
          {/* 
        <div
          className="bg-gray-50 rounded-2xl shadow-sm transition-all duration-300 ease-out
            hover:shadow-lg hover:scale-[1.02] lg:h-105"
        >
          <div className="flex items-center gap-2 mb-6 bg-blue-50 w-full rounded-tl-2xl rounded-tr-2xl p-4">
            <div className=" w-8 h-8 text-blue-400 flex items-center justify-center">
              <FaRegCalendar size={24} />
            </div>
            <h2 className="text-gray-700 font-semibold m-0">Daily Streak</h2>
          </div>

          <div className="text-4xl font-extrabold text-purple-600 p-4">
            1 day
          </div>

          <div className="flex justify-between mb-4 p-4">
            {days.map((day, index) => (
              <div
                key={index}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  checkedDays.includes(day)
                    ? "bg-gray-300 text-gray-600 ring-2 ring-purple-700"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-600 lg:-mt-3">
            Check in daily to to earn +5 points
          </p>

          <div className="p-4">
            <button
              disabled={claimedToday}
              className={`w-full py-3 rounded-full font-medium transition-all  ${
                claimedToday
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                    clipRule="evenodd"
                  />
                </svg>
                {claimedToday ? "Claimed Today" : "Claim Points"}
              </span>
            </button>
          </div>
        </div> */}

          <DailyStreak />

          <div
            className=" transition-all duration-300 ease-out
            hover:shadow-lg hover:scale-[1.02] rounded-b-2xl shadow-md lg:h-105"
          >
            <div className="bg-linear-to-br from-blue-600 to-blue-200 rounded-tl-2xl rounded-tr-2xl shadow-lg text-white">
              <div className="flex justify-between items-center mb-2 p-6  ">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-semibold bg-white/30 px-3 w-fit py-1 rounded-full">
                    Featured
                  </span>
                  <h2 className="text-lg font-bold">Top Tool Spotlight</h2>
                  <h3
                    className="text-lg
                 font-semibold"
                  >
                    Reclaim
                  </h3>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-15 h-15 flex items-center justify-center">
                    <Image
                      src="/shapes.png"
                      width={100}
                      height={100}
                      alt="img"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 mb-6 pt-2 pb-4 px-6 ">
              <div className=" w-8 h-8 text-purple-400 shadow-2xl flex items-center justify-center">
                <FaRegCalendar size={24} />
              </div>
              <div className="mt-1.5">
                <h4 className="font-semibold text-xs mb-1">
                  Automate and Optimize Your Schedule
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Reclaim.ai is an AI-powered calendar assistant that
                  automatically schedules your tasks, meetings, and breaks to
                  boost productivity. Free to try — earn Flowya Points when you
                  sign up!
                </p>
              </div>
            </div>

            <div className="flex gap-3 justify-between border-t border-gray-200 mb-6">
              <button className="bg-purple-600 mt-2 mx-6  text-white rounded-full font-semibold hover:bg-purple-700 transition-all flex items-center justify-center gap-2 text-sm w-fit px-4 py-0 cursor-pointer">
                <FaUserPlus size={20} />
                Sign up
              </button>
              <button className=" bg-linear-to-r mt-2 from-pink-500 text-sm to-purple-600 text-white py-3 rounded-full px-4 font-semibold hover:from-pink-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2">
                <FaGift size={20} />
                Claim 50 pts
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="my-6">
        <SectionTitle title="Earn More Points" />
        <div className="my-6 flex flex-col lg:flex-row gap-5 justify-center lg:justify-normal">
          <div
            className="border border-gray-100 hover:border-purple-700 bg-gray-50 rounded-2xl shadow-sm transition-all duration-300 ease-out
            hover:shadow-lg hover:scale-[1.02] w-full lg:w-85"
          >
            <div className="flex items-center gap-4 p-6 bg-white rounded-tl-2xl rounded-tr-2xl">
              <div className="bg-purple-100 p-2 text-purple-700 rounded-lg">
                <FaRegStar size={24} />
              </div>
              <p className="m-0 text-sm font-bold">
                Refer and win 10,000 points!
              </p>
            </div>
            <p className="m-0 text-sm font-semibold leading-5 p-4">
              Invite 3 friends by Nov 20 and earn a chance to be one of 5
              winners of{" "}
              <b className="text-purple-700 font-bold">10,000 points. </b>{" "}
              Friends must complete onboarding to qualify.
            </p>
          </div>

          <div
            className="border border-gray-100 hover:border-purple-700 bg-gray-50 rounded-2xl shadow-sm transition-all duration-300 ease-out
            hover:shadow-lg hover:scale-[1.02] w-full lg:w-85"
          >
            <div className="flex items-center gap-4 p-6 bg-white rounded-tl-2xl rounded-tr-2xl">
              <div className="bg-purple-100 p-2 text-purple-700 rounded-lg">
                <IoShareSocialOutline size={24} />
              </div>
              <div className="flex flex-col ">
                <p className="m-0 text-sm leading-5 font-semibold">
                  Share Your Stack
                </p>
                <p className="m-0 text-xs leading-5 font-light text-gray-500">
                  Earn +25 pts
                </p>
              </div>
            </div>
            <div className="flex justify-between p-4 items-center">
              <p className="m-0 text-sm leading-5 font-semibold">
                Share your tool stack
              </p>
              <button className="flex cursor-pointer gap-3 justify-center items-center text-purple-700 bg-purple-100 hover:bg-purple-800 hover:text-white py-2 px-4 m-0 text-sm font-bold rounded-full">
                <IoShareSocialOutline size={24} />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="my-6">
        <SectionTitle title="Refer and Earn" />
        <div className="my-6 border border-gray-50 rounded-2xl shadow-lg">
          <div className="rounded-tl-2xl flex items-center gap-6 rounded-tr-2xl bg-blue-50 p-4 shadow-[0_-6px_12px_-2px_rgba(0,0,0,0.12)]">
            <FiUsers size={24} className="text-purple-700" />
            <div className="flex flex-col gap-1">
              <h4 className="text-xl font-bold">Share Your Link</h4>
              <p className="m-0 text-xs text-gray-600 tracking-wide">
                Invite friends and earn 25 points when they join!
              </p>
            </div>
          </div>

          <div className="my-8 flex justify-around">
            <div className="flex flex-col justify-center items-center">
              <b className="text-purple-700 text-2xl font-bold">0</b>
              <p className="text-sm font-light">Referrals</p>
            </div>
            <div className="flex flex-col justify-center items-center">
              <b className="text-purple-700 text-2xl font-bold">0</b>
              <p className="text-sm font-light">Points</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl mx-4 px-10 py-4">
            <p className="text-xs mb-3 ">Your personal referral link:</p>
            <div
              onClick={() => setActive(!active)}
              className={`flex items-center bg-white justify-between rounded-xl p-2 border border-gray-300
        ${active ? "border-purple-700 border-2" : ""}
      `}
            >
              <p className="text-xs lg:text-sm">{text}</p>
              {copy ? (
                <MdDone size={24} className="text-purple-700" />
              ) : (
                <RxCopy
                  size={24}
                  className="cursor-pointer text-purple-700"
                  onClick={() => copyToClipboard(text)}
                />
              )}
            </div>
          </div>

          <div className="flex justify-center gap-4 items-center mt-10 mb-6">
            <Link
              href=""
              className="p-1 transition-transform duration-300 ease-out
         hover:-translate-y-1 rounded-full bg-blue-700 text-white"
            >
              <FaFacebookF size={20} />
            </Link>
            <Link
              href=""
              className="p-1 transition-transform duration-300 ease-out
         hover:-translate-y-1 rounded-full bg-black text-white"
            >
              <FaXTwitter size={20} />
            </Link>
            <Link
              href=""
              className="p-1 transition-transform duration-300 ease-out
         hover:-translate-y-1 rounded-full bg-blue-700 text-white"
            >
              <FaLinkedinIn size={20} />
            </Link>
            <Link
              href=""
              className="p-1 transition-transform duration-300 ease-out
         hover:-translate-y-1 rounded-full bg-green-700 text-white"
            >
              <FaWhatsapp size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
