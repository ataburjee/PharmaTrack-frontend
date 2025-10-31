import { motion } from "framer-motion";
import { FiX, FiEdit, FiSave, FiTrash } from "react-icons/fi";
import { useEffect } from "react";

export default function OrderDetailModal({
  order,
  setOrder,
  onClose,
  isEditing,
  setIsEditing,
  onUpdate,
  onDelete,
  onAdd, // 🆕 add mode callback
  mode = "view", // 🆕 'view' | 'edit' | 'add'
}) {
  // 🆕 Initialize empty order for Add Mode
  useEffect(() => {
    if (mode === "add" && !order) {
      setOrder({
        supplierName: "",
        orderDate: new Date().toISOString().split("T")[0],
        deliveryDate: "",
        remarks: "",
        status: "PENDING",
        totalAmount: 0,
        orderItems: [],
      });
    }
  }, [mode, order]);

  useEffect(() => {
    console.log("Current order:", order);
  }, [order]);

  if (!order) return null;

  const isAddMode = mode === "add";
  const isEditable = isAddMode || isEditing;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex justify-end"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full sm:w-[420px] h-full shadow-2xl p-6 overflow-y-auto rounded-l-2xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-green-500 to-yellow-400 bg-clip-text text-transparent">
            {isAddMode
              ? "Add New Order"
              : isEditing
              ? "Edit Order"
              : "Order Details"}
          </h1>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Main Info */}
        <div className="space-y-4 text-gray-700">
          {/* Supplier Name */}
          <div>
            <h3 className="font-medium">Supplier Name</h3>
            {isEditable ? (
              <input
                type="text"
                value={order.supplierName}
                onChange={(e) =>
                  setOrder({ ...order, supplierName: e.target.value })
                }
                className="w-full border rounded-lg p-2"
                placeholder="Enter supplier name"
              />
            ) : (
              <p>{order.supplierName}</p>
            )}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium">Order Date</h3>
              {isEditable ? (
                <input
                  type="date"
                  value={order.orderDate}
                  onChange={(e) =>
                    setOrder({ ...order, orderDate: e.target.value })
                  }
                  className="w-full border rounded-lg p-2"
                />
              ) : (
                <p>{order.orderDate}</p>
              )}
            </div>
            <div>
              <h3 className="font-medium">Delivery Date</h3>
              {isEditable ? (
                <input
                  type="date"
                  value={order.deliveryDate}
                  onChange={(e) =>
                    setOrder({ ...order, deliveryDate: e.target.value })
                  }
                  className="w-full border rounded-lg p-2"
                />
              ) : (
                <p>{order.deliveryDate}</p>
              )}
            </div>
          </div>

          {/* Remarks */}
          <div>
            <h3 className="font-medium">Remarks</h3>
            {isEditable ? (
              <textarea
                value={order.remarks}
                onChange={(e) =>
                  setOrder({ ...order, remarks: e.target.value })
                }
                className="w-full border rounded-lg p-2"
                placeholder="Enter remarks"
              />
            ) : (
              <p>{order.remarks}</p>
            )}
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold text-lg border-b mb-2">
              Order Items
            </h3>

            <div className="space-y-3">
              {order.orderItems.length > 0 ? (
                order.orderItems.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 border rounded-lg bg-gray-50 shadow-sm"
                  >
                    {isEditable ? (
                      <input
                        type="text"
                        value={item.medicineName}
                        onChange={(e) => {
                          const newItems = [...order.orderItems];
                          newItems[index].medicineName = e.target.value;
                          setOrder({ ...order, orderItems: newItems });
                        }}
                        className="w-full border rounded p-1 mb-2"
                        placeholder="Medicine name"
                      />
                    ) : (
                      <p className="font-medium">{item.medicineName}</p>
                    )}

                    <div className="flex justify-between items-center text-sm mt-2">
                      {isEditable ? (
                        <>
                          <label className="text-gray-600">Qty:</label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => {
                              const newItems = [...order.orderItems];
                              newItems[index].quantity = Number(e.target.value);
                              newItems[index].totalPrice =
                                newItems[index].quantity *
                                newItems[index].unitPrice;
                              const updatedTotal = newItems.reduce(
                                (sum, it) => sum + it.totalPrice,
                                0
                              );
                              setOrder({
                                ...order,
                                orderItems: newItems,
                                totalAmount: updatedTotal,
                              });
                            }}
                            className="w-16 border rounded p-1 text-center"
                          />
                        </>
                      ) : (
                        <span>Qty: {item.quantity}</span>
                      )}

                      <span>Unit: ₹{item.unitPrice}</span>
                      <span>Total: ₹{item.totalPrice}</span>

                      {isEditable && (
                        <FiTrash
                          onClick={() => {
                            const updatedItems = order.orderItems.filter(
                              (_, i) => i !== index
                            );
                            const updatedTotal = updatedItems.reduce(
                              (sum, it) => sum + it.totalPrice,
                              0
                            );
                            setOrder({
                              ...order,
                              orderItems: updatedItems,
                              totalAmount: updatedTotal,
                            });
                          }}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                        />
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No items added yet.</p>
              )}

              {/* 🆕 Add Item Button for Add/Edit Mode */}
              {isEditable && (
                <button
                  onClick={() => {
                    const newItems = [
                      ...order.orderItems,
                      {
                        medicineName: "",
                        quantity: 1,
                        unitPrice: 0,
                        totalPrice: 0,
                      },
                    ];
                    setOrder({ ...order, orderItems: newItems });
                  }}
                  className="w-full text-blue-600 border border-blue-300 rounded-lg py-2 hover:bg-blue-50 transition"
                >
                  + Add Item
                </button>
              )}
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center border-t pt-3 mt-3">
            <h3 className="font-semibold text-lg">Total Amount</h3>
            <p className="text-xl font-bold text-green-600">
              ₹{order.totalAmount}
            </p>
          </div>

          {/* Status */}
          <div>
            <h3 className="font-medium">Status</h3>
            {isEditable ? (
              <select
                value={order.status}
                onChange={(e) =>
                  setOrder({ ...order, status: e.target.value })
                }
                className="w-full border rounded-lg p-2"
              >
                <option value="PENDING">Pending</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            ) : (
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  order.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.status === "DELIVERED"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.status}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex justify-between">
          {isAddMode ? (
            <>
              <button
                onClick={() => onAdd(order)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
              >
                <FiSave className="w-4 h-4" /> Add Order
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
              >
                <FiX className="w-4 h-4" /> Cancel
              </button>
            </>
          ) : isEditing ? (
            <>
              <button
                onClick={() => onUpdate(order.id, order)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
              >
                <FiSave className="w-4 h-4" /> Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  onClose();
                }}
                className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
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
                onClick={() => onDelete(order.id)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm"
              >
                <FiTrash className="w-4 h-4" /> Delete
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
