import { create } from "zustand";
import axios from "axios";
import { toast } from "react-toastify";

export const OrderStore = create((set, get) => ({
  orders: [],
  loading: false,

  // Fetch all orders
  fetchOrders: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("http://localhost:8080/pharmatrack/orders");
      set({ orders: response.data, loading: false });
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      toast.error("Failed to fetch orders");
      set({ loading: false });
    }
  },

  fetchColumns: async () => {
    try {
      const res = await axios.get("http://localhost:8080/pharmatrack/orders/columns");
      set({ columnArray: res.data });
      return res.data;
    } catch (err) {
      console.error("Error fetching suppliers:", err);
      set({ error: err.message, loading: false });
    }

  },

  // Add a new order
  addOrder: async (order) => {
    try {
      const response = await axios.post("http://localhost:8080/pharmatrack/orders", order);
      set({ orders: [...get().orders, response.data] });
      toast.success("Order created successfully!");
      return response.data;
    } catch (err) {
      console.error("Failed to add order:", err);
      toast.error("Failed to add order");
    }
  },

  // Update existing order
  updateOrder: async (orderId, updatedOrder) => {
    try {
      const response = await axios.put(`http://localhost:8080/pharmatrack/orders/${orderId}`, updatedOrder);
      set({
        orders: get().orders.map((o) => (o.id === orderId ? response.data : o)),
      });
      toast.success("Order updated successfully!");
      return response.data;
    } catch (err) {
      console.error("Failed to update order:", err);
      toast.error("Failed to update order");
    }
  },

  // Delete an order
  deleteOrder: async (orderId) => {
    try {
      const res = await axios.delete(`http://localhost:8080/pharmatrack/orders/${orderId}`);
      set({ orders: get().orders.filter((o) => o.id !== orderId) });
      return res.status;
    } catch (err) {
      console.error("Failed to delete order:", err);
    }
  },

  // Utility: find order by ID
  getOrderById: (orderId) => get().orders.find((o) => o.id === orderId),
}));
