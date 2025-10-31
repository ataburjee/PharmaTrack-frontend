import { create } from "zustand";
import axios from "axios";

export const useSupplierStore = create((set, get) => ({
  suppliers: [],
  columnArray: [],
  addSupplierResStatus: 0,
  loading: false,
  error: null,

  fetchSuppliers: async () => {
    try {
      set({ loading: true });
      const res = await axios.get("http://localhost:8080/pharmatrack/suppliers");
      set({ suppliers: res.data, loading: false });
      // console.log("Inside fetchSuppliers : ", res.data);
    } catch (err) {
      console.error("Error fetching suppliers:", err);
      set({ error: err.message, loading: false });
    }
  },

  fetchColumns: async () => {
    try {
      const res = await axios.get("http://localhost:8080/pharmatrack/suppliers/columns");
      set({ columnArray: res.data });
      return res.data;
    } catch (err) {
      console.error("Error fetching suppliers:", err);
      set({ error: err.message, loading: false });
    }

  },

  addSupplier: async (newSupplier) => {
    try {
      const res = await axios.post("http://localhost:8080/pharmatrack/suppliers", newSupplier);
      set({ addSupplierResStatus: res.status });
      await get().fetchSuppliers();
      return res.status;
    } catch (err) {
      console.error("Error adding supplier:", err);
    }
  },

  deleteSupplier: async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8080/pharmatrack/suppliers/${id}`);
      await get().fetchSuppliers();
      console.log(res);
      return {deleteStatus: res.status, deleteResponse: res.data};
    } catch (err) {
      console.error("Error deleting supplier:", err);
    }
  },

  updateSupplier: async (id, supplier) => {
    try {
      const res = await axios.put(`http://localhost:8080/pharmatrack/suppliers/${id}`, supplier);
      await get().fetchSuppliers();
      console.log("Inside updateSuplier... ", res);
      return {updateStatus: res.status};
    } catch (err) {
      console.error("Error updating supplier:", err);
    }
  },
}));
