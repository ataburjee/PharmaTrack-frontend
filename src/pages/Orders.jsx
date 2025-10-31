import { useState, useMemo, useEffect } from "react";
import {
  FiEdit,
  FiTrash,
  FiEye,
  FiGrid,
  FiList,
  FiSearch,
  FiPlus,
  FiBox,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { OrderStore } from "../store/OrderStore";
import OrderDetailModal from "../components/OrderDetailModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import SuppliersTable from "../components/PharmaTrackTable";
import OrderSummaryCards from "../components/OrderSummaryCards";

export default function Orders() {
  const { orders, fetchOrders, fetchColumns } = OrderStore();
  const [viewMode, setViewMode] = useState("table");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [columns, setColumns] = useState([]);

  useEffect(()=>{
    const loadData = async () => {
      await fetchOrders();
      const columnArray = await fetchColumns();
      const formattedColumnArray = columnArray.map((col) => {
        if(col.accessorKey === "totalAmount") {
          return {
            ...col,
            cell: ({getValue}) => {
              return ( <span className={`text-green-600 font-medium rounded-full`} > ₹ { getValue() } </span> );
            }
          }
        }
        if (col.accessorKey === "status") {
          return {
            ...col,
            cell: ({ getValue }) => {
              const status = getValue();
              const statusColors = {
                ACTIVE: "bg-green-100 text-green-700",
                PENDING: "bg-yellow-100 text-yellow-700",
                INACTIVE: "bg-gray-100 text-gray-600",
                CANCELED: "bg-red-100 text-red-700",
              };
              return (
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    statusColors[status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {status}
                </span>
              );
            },
          };
        }
        return col;
      });
  
      setColumns(formattedColumnArray);
    };
  
    loadData();
  }, [])

  // Filter orders by search
  const filteredOrders = useMemo(() => {
    return orders.filter(
      (o) =>
        o.supplierName?.toLowerCase().includes(search.toLowerCase()) ||
        o.id?.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  const handleDelete = async (id) => {
    console.log("Delete order id:", id);
    setShowConfirm(false);
  };

  const handleAddOrder = () => {
    setShowAddModal(true);
  };

  return (
    <div className="p-6 min-h-screen text-gray-900 dark:text-gray-100 transition-all">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
        <div>
        <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiBox className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Order Management
          </span>
        </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage and track all purchase orders efficiently
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="🔍 Search by supplier or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-72 px-4 py-2.5 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 backdrop-blur text-sm transition-all"
            />
          </div>

          <button
            onClick={handleAddOrder}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-md transition-all"
          >
            <FiPlus className="w-4 h-4" /> New Order
          </button>

          <button
            onClick={() => setViewMode(viewMode === "grid" ? "table" : "grid")}
            className="p-2 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all"
          >
            {viewMode === "grid" ? (
              <FiList className="w-5 h-5" />
            ) : (
              <FiGrid className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* STATS SECTION */}
      <OrderSummaryCards orders={orders}/>

      {/* ORDERS SECTION */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredOrders.length === 0 ? (
              <EmptyState />
            ) : (
              filteredOrders.map((order) => (
                <motion.div
                  layout
                  key={order.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={()=>setSelectedOrder(order)}
                  className="bg-white/90 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 transition-all p-5 flex flex-col justify-between hover:cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {order.supplierName}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        ID: {order.id.slice(0, 8)}...
                      </p>
                    </div>

                    {/* ✅ STATUS BADGE */}
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                        order.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : order.status === "APPROVED"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : order.status === "CANCELLED"
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                    >
                      {order.status || "Unknown"}
                    </span>
                  </div>

                  <div className="mt-3">
                    <p className="text-sm">
                      Items:{" "}
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        {order.orderItems.length}
                      </span>
                    </p>
                    <p className="text-sm">
                      Total:{" "}
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        ₹{order.totalAmount.toFixed(2)}
                      </span>
                    </p>
                  </div>

                  <div className="flex justify-end gap-3 mt-5">
                    <ActionButton
                      icon={<FiEye />}
                      color="blue"
                      onClick={() => setSelectedOrder(order)}
                    />
                    <ActionButton
                      icon={<FiEdit />}
                      color="yellow"
                      onClick={() => {
                        setSelectedOrder(order);
                        setIsEditing(true);
                      }}
                    />
                    <ActionButton
                      icon={<FiTrash />}
                      color="red"
                      onClick={() => {
                        setOrderToDelete(order);
                        setShowConfirm(true);
                      }}
                    />
                  </div>
                </motion.div>

              ))
            )}
          </motion.div>
        ) : (
          <SuppliersTable
            columns={columns}
            data={orders}
            globalFilter={search}
            onRowClick={(order) => {
              setSelectedOrder(order);
              setIsDrawerOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* MODALS */}
      {(selectedOrder || showAddModal) && (
        <OrderDetailModal
          order={selectedOrder}
          setOrder={setSelectedOrder}
          onClose={() => {
            setSelectedOrder(null);
            setIsEditing(false);
          }}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          onUpdate={() => console.log("Update order")}
          onDelete={() => console.log("Delete order")}
        />
      )}

      {showConfirm && (
        <DeleteConfirmationModal
          order={orderToDelete}
          onConfirm={() => handleDelete(orderToDelete.id)}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

const colorClasses = {
  blue: "bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-800/40",
  yellow: "bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-800/40",
  red: "bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-800/40",
  green: "bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-800/40",
};

const ActionButton = ({ icon, color, onClick }) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-lg transition ${colorClasses[color]}`}
  >
    {icon}
  </button>
);

const colorSummaryCard = {
  blue:"bg-blue-100/70 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-2xl shadow-md p-5",
  yellow:"bg-yellow-100/70 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow-md p-5",
  red:"bg-red-100/70 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-2xl shadow-md p-5",
  green:"bg-green-100/70 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-2xl shadow-md p-5",
}

const SummaryCard = ({ title, value, color }) => (
  <motion.div
    whileHover={{ y: -3 }}
    className={colorSummaryCard[color]}
  >
    <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
    <h3 className="text-2xl font-semibold mt-2">{value}</h3>
  </motion.div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
    <FiSearch className="w-12 h-12 mb-3 opacity-50" />
    <p className="text-lg font-medium">No orders found</p>
    <p className="text-sm">Try adjusting your filters or adding a new order</p>
  </div>
);
