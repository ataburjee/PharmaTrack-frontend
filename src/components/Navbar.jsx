import { useState, useRef, useEffect } from "react";
import {
  FiMapPin,
  FiChevronDown,
  FiChevronRight,
  FiLogOut,
  FiRefreshCw,
  FiHelpCircle,
  FiCreditCard,
  FiFileText,
  FiShoppingCart,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { MedicineStore } from "../store/MedicineStore";
import { Link } from "react-router-dom";
import { useAuth } from "../store/AuthStore";
import { toast } from "react-toastify";
import LiveLocation from "./LiveLocation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { logout } = useAuth();
  const fetchMedicines = MedicineStore((state) => state.fetchMedicines);
  const loading = MedicineStore((state) => state.loading);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRefresh = async () => {
    await fetchMedicines();
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/landing-page");
  };

  return (
    <header
      className="sticky top-0 z-[950] bg-gradient-to-b from-gray-900 to-gray-900 backdrop-blur-lg border-b border-gray-200 shadow-sm flex items-center justify-between px-6 py-2"
    >
      {/* Left - Location Info */}
      <div className="flex items-center gap-2 text-gray-700 font-medium">
        <LiveLocation/>
      </div>

      {/* Right side - Refresh + Profile */}
      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={handleRefresh}
          disabled={loading}
          className={`p-2 rounded-full transition ${
            loading
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-blue-50 hover:bg-blue-100 text-blue-600 border-none"
          }`}
          title="Refresh"
        >
          <FiRefreshCw
            className={`text-lg transition-transform ${
              loading ? "animate-spin" : ""
            }`}
          />
        </button>

        {/* Profile Section */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center gap-3 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-full transition"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-semibold shadow">
              A
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-semibold text-gray-800">Atabur</p>
              <p className="text-xs text-gray-500">
                atabur8119921@gmail.com
              </p>
            </div>
            <FiChevronDown
              className={`text-gray-500 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 w-80 bg-white/90 backdrop-blur-md shadow-lg rounded-2xl overflow-hidden border border-gray-100 z-[10001]"
              >
                {/* Profile Header */}
                <div className="flex items-center gap-4 px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100/60">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold shadow-sm">
                    A
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-semibold text-gray-900">Atabur</h2>
                    <p className="text-xs text-gray-500">
                      atabur8119921@gmail.com
                    </p>
                    <p className="text-xs text-gray-400">+91 8509571179</p>
                  </div>
                  <button className="ml-auto text-xs font-medium text-blue-600 hover:text-blue-800 transition">
                    Edit
                  </button>
                </div>

                {/* Quick Actions */}
                <div className="p-4 space-y-3">
                  <div className="bg-blue-50 hover:bg-blue-100 transition p-3 rounded-lg flex items-center justify-between cursor-pointer shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-inner font-bold">
                        +
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Pharma Plus Membership
                        </p>
                        <p className="text-xs text-gray-500">
                          Save 5% + Free Delivery
                        </p>
                      </div>
                    </div>
                    <FiChevronRight className="text-gray-400" />
                  </div>

                  <div className="bg-green-50 hover:bg-green-100 transition p-3 rounded-lg flex items-center justify-between cursor-pointer shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-green-600 shadow-inner">
                        💰
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Wallet Balance
                        </p>
                        <p className="text-xs text-gray-500">₹0</p>
                      </div>
                    </div>
                    <FiChevronRight className="text-gray-400" />
                  </div>
                </div>

                {/* Account Links */}
                <div className="border-t border-gray-100">
                  <div className="p-4 grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <Link
                      to="/orders"
                      className="text-left hover:bg-gray-50 p-2 rounded-md transition block"
                    >
                      <div className="flex items-center gap-2">
                        <FiShoppingCart className="text-blue-600 hover:text-blue-800 transition" />{" "}
                        Orders
                      </div>
                    </Link>

                    <Link
                      to="/notes"
                      className="text-left hover:bg-gray-50 p-2 rounded-md transition block"
                    >
                      <div className="flex items-center gap-2">
                        <FiFileText className="text-blue-600 hover:text-blue-800 transition" />{" "}
                        Saved Notes
                      </div>
                    </Link>

                    <Link
                      to="/addresses"
                      className="text-left hover:bg-gray-50 p-2 rounded-md transition block"
                    >
                      <div className="flex items-center gap-2">
                        <FiMapPin className="text-blue-600 hover:text-blue-800 transition" />{" "}
                        My Addresses
                      </div>
                    </Link>

                    <Link
                      to="/refunds"
                      className="text-left hover:bg-gray-50 p-2 rounded-md transition block"
                    >
                      <div className="flex items-center gap-2">
                        <FiCreditCard className="text-blue-600 hover:text-blue-800 transition" />{" "}
                        Refund Settings
                      </div>
                    </Link>

                    <Link
                      to="/help"
                      className="text-left hover:bg-gray-50 p-2 rounded-md transition block"
                    >
                      <div className="flex items-center gap-2">
                        <FiHelpCircle className="text-blue-600 hover:text-blue-800 transition" />{" "}
                        Need Help?
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Logout */}
                <div className="border-t border-gray-100 bg-gray-50 p-3">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-md transition"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
