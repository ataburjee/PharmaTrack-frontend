import { motion } from "framer-motion";

export default function SmartInsights() {
  return (
    <motion.div className="bg-indigo-50 rounded-3xl shadow p-6">
      <h4 className="font-semibold mb-3">🤖 Smart Insights</h4>
      <p className="text-sm text-gray-700">
        Based on recent sales, <strong>Amoxicillin</strong> and <strong>Paracetamol</strong> are
        expected to go out of stock within <strong>7 days</strong>. Restock recommended.
      </p>
    </motion.div>
  );
}
