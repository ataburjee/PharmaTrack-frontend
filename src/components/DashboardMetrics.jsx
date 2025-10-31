import React, { useEffect, useState } from "react";
import { RefreshCcw } from "lucide-react";

export default function DashboardMetrics({ medicines, onRefresh }) {
  const [autoRefresh, setAutoRefresh] = useState(null);

  const total = medicines.length;
  const lowStock = medicines.filter((m) => m.stock < 15).length;
  const expired = medicines.filter((m) => new Date(m.expiry) < new Date()).length;
  const expiringSoon = medicines.filter(
    (m) => new Date(m.expiry) - new Date() < 1000 * 60 * 60 * 24 * 30
  ).length;

  useEffect(() => {
    const timer = setInterval(() => {
      onRefresh();
    }, 30000); // auto-refresh every 30 sec
    setAutoRefresh(timer);
    return () => clearInterval(timer);
  }, [onRefresh]);

  const cards = [
    { title: "Total Medicines", value: total, color: "bg-blue-500" },
    { title: "Low Stock", value: lowStock, color: "bg-yellow-500" },
    { title: "Expired", value: expired, color: "bg-red-500" },
    { title: "Expiring Soon", value: expiringSoon, color: "bg-orange-500" },
  ];

  return (
    <div className="flex flex-wrap gap-4 items-center justify-between">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`flex-1 min-w-[200px] p-5 rounded-2xl shadow-sm text-white ${card.color} transition hover:scale-[1.02]`}
        >
          <h3 className="text-lg font-medium">{card.title}</h3>
          <p className="text-3xl font-bold mt-1">{card.value}</p>
        </div>
      ))}

      <button
        onClick={onRefresh}
        className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg shadow hover:bg-gray-200 text-gray-700 font-medium"
      >
        <RefreshCcw className="w-4 h-4" /> Refresh
      </button>
    </div>
  );
}
