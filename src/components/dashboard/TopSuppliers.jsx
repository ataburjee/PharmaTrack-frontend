import { motion } from "framer-motion";

const suppliers = [
  { name: "Sun Pharma", deliveries: 25 },
  { name: "Cipla", deliveries: 19 },
  { name: "Dr. Reddy's", deliveries: 15 },
  { name: "Lupin Ltd", deliveries: 13 },
];

export default function TopSuppliers() {
  return (
    <motion.div className="bg-white rounded-3xl shadow p-6">
      <h4 className="font-semibold mb-4">🏭 Top Suppliers</h4>
      <ul className="space-y-3 text-gray-700">
        {suppliers.map((s, i) => (
          <li key={i} className="flex justify-between items-center border-b pb-1">
            <span>{s.name}</span>
            <span className="text-sm text-gray-500">{s.deliveries} Deliveries</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
