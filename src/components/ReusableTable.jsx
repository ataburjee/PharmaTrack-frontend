import { motion } from "framer-motion";
import { FiMoreVertical } from "react-icons/fi";
import { useState, useRef, useEffect } from "react";

export default function ReusableTable({
  title = "Table Title",
  columns = [],
  data = [],
  actions = [],
  showActions = true,
  onRowClick,
  tableColor = "from-blue-50 to-blue-100",
}) {
  const [menuOpen, setMenuOpen] = useState(null);
  const menuRef = useRef();

  // close menu when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <div className="h-1 w-20 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="min-w-full border-collapse">
          <thead className={`bg-gradient-to-r ${tableColor}`}>
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className="text-left text-sm font-semibold text-gray-700 uppercase px-4 py-3 tracking-wide"
                >
                  {col.header}
                </th>
              ))}
              {showActions && <th className="text-right px-4 py-3 text-gray-700">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIdx) => (
                <motion.tr
                  key={rowIdx}
                  whileHover={{ scale: 1.01, backgroundColor: "#f9fafb" }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onRowClick && onRowClick(row)}
                  className="border-b border-gray-100 cursor-pointer"
                >
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-4 py-3 text-sm text-gray-700">
                      {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                    </td>
                  ))}

                  {showActions && (
                    <td className="relative px-4 py-3 text-right menu-area" ref={menuRef}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuOpen(menuOpen === rowIdx ? null : rowIdx);
                        }}
                        className="p-1.5 rounded-full text-gray-500 hover:text-blue-600"
                      >
                        <FiMoreVertical className="w-5 h-5" />
                      </button>

                      {menuOpen === rowIdx && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: -5 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-4 top-9 px-2 bg-white/90 backdrop-blur-md shadow-lg rounded-xl border z-50"
                        >
                          {actions.map((action, idx) => (
                            <MenuItem
                              key={idx}
                              {...action}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick && action.onClick(row);
                                setMenuOpen(null);
                              }}
                            />
                          ))}
                        </motion.div>
                      )}
                    </td>
                  )}
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (showActions ? 1 : 0)} className="py-6 text-center text-gray-400">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

const MenuItem = ({ icon, label, danger, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md transition-all hover:bg-gray-100 ${
      danger ? "text-red-600" : "text-gray-700"
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);
