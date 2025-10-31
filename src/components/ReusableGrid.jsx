import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMoreVertical, FiChevronRight } from "react-icons/fi";

export default function ReusableGrid({
  title,
  subtitle,
  avatar,
  status,
  fields = [],
  menuActions = [],
  onClick,
  showMenu = true,
  cardColor = "from-blue-100 to-blue-200",
  textColor = "text-blue-700",
  showFooter = true,
  footerText,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // close menu when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.2 }}
  className="relative bg-white shadow-md rounded-2xl p-6 cursor-pointer border border-gray-100 hover:shadow-lg flex flex-col justify-between w-full"
  onClick={(e) => {
    if (e.target.closest(".menu-area")) return; // prevent click on menu
    if (onClick) onClick(); // ✅ No undefined 'supplier'
  }}
  
>


      {/* Header */}
      <div className="flex items-center justify-between mb-3 relative">
        <div className="flex items-center gap-3 min-w-0">
          {avatar && (
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-r ${cardColor} flex items-center justify-center ${textColor} text-xl font-bold flex-shrink-0`}
            >
              {avatar}
            </div>
          )}
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-gray-800 truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-gray-500 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Status + Menu */}
        <div className="flex items-center gap-2 relative menu-area" ref={menuRef}>
          {status && (
            <span
              className={`text-xs py-1 px-2 rounded-full ${
                status === "ACTIVE"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              } whitespace-nowrap`}
            >
              {status}
            </span>
          )}

            {/* For three dot */}
          {showMenu && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(!menuOpen);
                }}
                className="p-1.5 rounded-full bg-transparent transition text-gray-500 border-none hover:text-blue-600"
              >
                <FiMoreVertical className="w-5 h-5" />
              </button>

              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-9 px-1 bg-gray-200 backdrop-blur-md shadow-lg rounded-xl border z-50"
                >
                  {menuActions.map((action, idx) => (
                    <MenuItem key={idx} {...action} />
                  ))}
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Dynamic Info Section */}
      <div className="grid grid-cols-1 gap-2 mt-2 text-gray-700 text-sm">
        {fields.map((f, idx) => (
            <InfoRow key={idx} {...f} />
        ))}
      </div>

      {/* Footer */}
      {showFooter && (
        <div className="flex items-center justify-between mt-5">
          <p className="text-xs text-gray-500 truncate">{footerText}</p>
          <FiChevronRight className="text-gray-400 flex-shrink-0" />
        </div>
      )}
    </motion.div>
  );
}

const MenuItem = ({ icon, label, onClick, danger }) => (
  <button
    onClick={(e) => {
      e.stopPropagation();
      onClick && onClick();
    }}
    className={`flex items-center gap-2 my-1 py-2 text-sm transition-all bg-transparent hover:bg-gray-100 border-none ${
      danger ? "text-red-600" : "text-gray-700"
    }`}
  >
    {icon}
    {/* <span>{label}</span> */}
  </button>
);

const InfoRow = ({ icon, label, value, showIcon = true }) => (
  <div className="flex items-start gap-2 break-words">
    {showIcon && <span className="flex-shrink-0 text-blue-500">{icon}</span>}
    <span className="truncate font-medium">{label}</span>
    <span className="truncate">{value || "N/A"}</span>
  </div>
);
