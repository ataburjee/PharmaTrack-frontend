import { motion } from "framer-motion";
import {
  FiEdit,
  FiTrash,
  FiX,
  FiSave,
  FiMail,
  FiPhone,
  FiMapPin,
  FiPlusCircle,
} from "react-icons/fi";

export default function SupplierDetailModal({
  supplier,
  setSupplier,
  onClose,
  isEditing,
  setIsEditing,
  onUpdate,
  onDelete,
  onAdd,
}) {
  // ✅ Always have a fallback supplier
  supplier = supplier || {
    name: "",
    email: "",
    contact: "",
    address: "",
    status: "ACTIVE",
  };

  const isAddMode = !supplier.id;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000]"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer content */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.3 }}
        className="absolute right-0 top-0 h-full bg-white shadow-2xl overflow-y-auto rounded-l-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white w-full sm:w-[420px] h-full p-6 overflow-y-auto rounded-l-2xl relative">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="flex items-center gap-2 text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-500 via-yellow-400 to-green-400 bg-clip-text text-transparent animate-gradient-x">
                {isAddMode
                  ? "Add Supplier"
                  : isEditing
                  ? "Edit Supplier"
                  : "Supplier Details"}
              </span>
            </h1>
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-gray-100"
            >
              <FiX className="w-4 h-5" />
            </button>
          </div>

          {/* Details */}
          <div className="space-y-4">
            {["name", "email", "contact", "address"].map((field) => (
              <div key={field}>
                <h3 className="font-medium text-gray-700 capitalize">{field}</h3>
                {(isEditing || isAddMode) ? (
                  <input
                    type="text"
                    value={supplier?.[field] || ""}
                    onChange={(e) =>
                      setSupplier({ ...supplier, [field]: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800 flex items-center gap-1">
                    {field === "email" && <FiMail className="text-gray-400" />}
                    {field === "contact" && <FiPhone className="text-gray-400" />}
                    {field === "address" && <FiMapPin className="text-gray-400" />}
                    {supplier?.[field] || "—"}
                  </p>
                )}
              </div>
            ))}

            {/* Status */}
            <div>
              <h3 className="font-medium text-gray-700">Status</h3>
              {(isEditing || isAddMode) ? (
                <select
                  value={supplier?.status || "ACTIVE"}
                  onChange={(e) =>
                    setSupplier({ ...supplier, status: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              ) : (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    supplier.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {supplier.status}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-between">
            {isAddMode ? (
              <>
                <button
                  onClick={() => onAdd(supplier)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiPlusCircle className="w-4 h-4" /> Add
                </button>
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiX className="w-4 h-4" /> Cancel
                </button>
              </>
            ) : isEditing ? (
              <>
                <button
                  onClick={() => onUpdate(supplier.id, supplier)}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiSave className="w-4 h-4" /> Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiX className="w-4 h-4" /> Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiEdit className="w-4 h-4" /> Edit
                </button>
                <button
                  onClick={() => onDelete(supplier)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
                >
                  <FiTrash className="w-4 h-4" /> Delete
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
