import { motion } from "framer-motion";

export default function QuickActions() {
  const actions = ["Add Medicine", "New Order", "Generate Report", "Supplier Insights"];

  return (
    <motion.div className="flex flex-wrap gap-3 justify-center mt-4">
      {actions.map((a, i) => (
        <motion.button
          key={i}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md"
        >
          {a}
        </motion.button>
      ))}
    </motion.div>
  );
}
