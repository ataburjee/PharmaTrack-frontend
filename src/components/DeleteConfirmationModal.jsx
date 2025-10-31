import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiTrash2 } from "react-icons/fi";

export default function DeleteConfirmationModal({ isOpen, onClose, onConfirm }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Box */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-[1050] p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-2 rounded-full bg-transparent text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/20 transition-all duration-200"
                    >
                    <FiX className="w-5 h-5" />
                </button>

              <div className="flex justify-center mb-4">
                <div className="bg-red-100 text-red-600 p-3 rounded-full">
                  <FiTrash2 className="w-6 h-6" />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                Are you sure you want to delete this order?
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                This action cannot be undone. Please confirm before proceeding.
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium shadow-md transition-all"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
