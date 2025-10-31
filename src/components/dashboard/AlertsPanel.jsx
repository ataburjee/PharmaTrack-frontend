import { motion } from "framer-motion";
import { FiAlertTriangle, FiClock, FiPackage } from "react-icons/fi";

export default function AlertsPanel({ medicines }) {
  const today = new Date();

  // Compute alerts
  const alerts = medicines
    .map((m) => {
      const expiry = new Date(m.expiry);
      const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
      const qty = Number(m.quantity) || 0;

      if (daysLeft < 0) {
        return { type: "expired", name: m.name, daysLeft, qty };
      } else if (daysLeft <= 30) {
        return { type: "expiring", name: m.name, daysLeft, qty };
      } else if (qty <= 10) {
        return { type: "lowStock", name: m.name, qty };
      }
      return null;
    })
    .filter(Boolean);

  // Determine alert styles dynamically
  const getAlertStyle = (type) => {
    switch (type) {
      case "expired":
        return {
          icon: <FiAlertTriangle className="text-red-500" />,
          label: "Expired",
          bg: "bg-red-50",
          border: "border-red-200",
          text: "text-red-700",
        };
      case "expiring":
        return {
          icon: <FiClock className="text-yellow-500" />,
          label: "Expiring Soon",
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          text: "text-yellow-700",
        };
      case "lowStock":
        return {
          icon: <FiPackage className="text-orange-500" />,
          label: "Low Stock",
          bg: "bg-orange-50",
          border: "border-orange-200",
          text: "text-orange-700",
        };
      default:
        return {};
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl shadow-md p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <FiAlertTriangle className="text-red-500" />
          Alerts
        </h2>
        <span className="text-sm text-gray-400">{alerts.length} alerts</span>
      </div>

      {alerts.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-3">
          ✅ All medicines are in good condition!
        </p>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          {alerts.map((alert, i) => {
            const style = getAlertStyle(alert.type);
            return (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-xl border ${style.bg} ${style.border}`}
              >
                <div className="flex items-center gap-3">
                  {style.icon}
                  <div>
                    <p className={`font-medium ${style.text}`}>{alert.name}</p>
                    <p className="text-xs text-gray-500">
                      {alert.type === "expired" && "Already expired"}
                      {alert.type === "expiring" &&
                        `Expires in ${alert.daysLeft} days`}
                      {alert.type === "lowStock" &&
                        `Only ${alert.qty} units left`}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
