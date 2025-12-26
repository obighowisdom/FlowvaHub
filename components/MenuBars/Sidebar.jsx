"use client";
import { useState } from "react";
import { FaHouse } from "react-icons/fa6";
import { FaCompass } from "react-icons/fa";
import { PiBookOpenUserFill } from "react-icons/pi";
import { IoLayers } from "react-icons/io5";
import { BsCreditCard2BackFill } from "react-icons/bs";
import { MdDiamond } from "react-icons/md";
import { RiUserSettingsFill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";

import { Menu } from "lucide-react";
import Image from "next/image";

// Sidebar Component
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: FaHouse, label: "Home", href: "#" },
    { icon: FaCompass, label: "Discover", href: "#" },
    { icon: PiBookOpenUserFill, label: "Library", href: "#" },
    { icon: IoLayers, label: "Tech Stack", href: "#" },
    { icon: BsCreditCard2BackFill, label: "Subscriptions", href: "#" },
    { icon: MdDiamond, label: "Rewards Hub", href: "#", active: true },
    { icon: RiUserSettingsFill, label: "Settings", href: "#" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#0000007c] bg-opacity-50 overflow-hidden z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } w-64`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-6">
          <Image src="/logo.png" width={150} height={40} alt="logo" />
        </div>

        {/* Menu Items */}
        <nav
          className="flex-1 p-4 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 180px)" }}
        >
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className={`flex items-center font-bold gap-3 px-4 py-3 rounded-lg transition-colors ${
                    item.active
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-700 hover:bg-purple-100 hover:text-purple-500"
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-500 mx-2 bg-white">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer">
            <div className="w-10 h-10 rounded-full ">
              <Image
                src="/profileImg.jpg"
                width={70}
                height={70}
                alt="profileImg"
                className="w-10 h-10 rounded-full "
              />
            </div>
            <div className="flex-1 min-w-0 gap-2">
              <p className="text-sm font-semibold text-gray-950 truncate">
                Wisdom
              </p>
              <p className="text-xs text-gray-500 truncate">
                aramenkhosewisdom@g...
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      {isOpen ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed pl-48 z-50 p-2 rounded-lg  "
        >
          <IoCloseSharp size={34} className="text-gray-700" />
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg  hover:bg-gray-50 transition-colors"
        >
          <Menu size={34} className="text-gray-700" />
        </button>
      )}
    </>
  );
};

export default Sidebar;
