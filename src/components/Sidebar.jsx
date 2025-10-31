import React, { useState, useEffect } from "react";
import {
  FiHome,
  FiBox,
  FiBarChart2,
  FiBell,
  FiTruck,
  FiShoppingCart,
  FiSettings,
  FiHelpCircle,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/Pharmatrack_logo.png";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  const navItems = [
    { label: "Dashboard", icon: FiHome, path: "/dashboard" },
    { label: "Medicines", icon: FiBox, path: "/medicines" },
    { label: "Orders", icon: FiShoppingCart, path: "/orders" },
    { label: "Suppliers", icon: FiTruck, path: "/suppliers" },
    { label: "Analytics", icon: FiBarChart2, path: "/analytics" },
    { label: "Reports", icon: FiBarChart2, path: "/reports" },
    { label: "Alerts", icon: FiBell, path: "/alerts" },
  ];

  const bottomItems = [
    { label: "Settings", icon: FiSettings, path: "/settings" },
    { label: "Help", icon: FiHelpCircle, path: "/help" },
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.marginLeft = isOpen
      ? isMobile
        ? "0"
        : "15rem"
      : isMobile
      ? "0"
      : "5rem";
  }, [isOpen, isMobile]);

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[900]"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <motion.aside
        animate={{ width: isOpen ? "15rem" : "5rem" }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-900 text-white shadow-2xl z-[900] flex flex-col justify-between"
      >
        {/* --- TOP SECTION --- */}
        <div>
          {/* Compact Logo + Toggle Row */}
          <div className="flex items-center justify-between px-3 py-4">
            {isOpen && (
              <div className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="logo"
                  className="w-9 h-9 object-contain mix-blend-screen"
                />
                
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-500 via-yellow-400 to-green-400 bg-clip-text text-transparent animate-gradient-x">
                    PharmaTrack
                  </span>
              </div>
            )}

            {/* Collapse Button beside logo */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg shadow-md transition-all ml-2"
            >
              {isOpen ? (
                <FiChevronLeft className="w-5 h-5" />
              ) : (
                <FiChevronRight className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Navigation (no extra margin-top) */}
          <nav className="flex flex-col gap-2 px-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-gray-700 shadow-md"
                        : "hover:bg-gray-700/50 hover:shadow-sm"
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  {isOpen && <span>{item.label}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* --- BOTTOM SECTION --- */}
        <div className="flex flex-col gap-2 px-3 mb-5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gray-700 shadow-md"
                      : "hover:bg-gray-700/50 hover:shadow-sm"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {isOpen && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </div>
      </motion.aside>
    </>
  );
}
