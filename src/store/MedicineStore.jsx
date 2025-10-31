import { create } from "zustand";
import axios from "axios";

export const MedicineStore = create((set, get) => ({
  medicines: [],
  categories: [],
  loading: false,
  error: null,
  addMedicineResStatus: 0,

  fetchMedicineCategories: async () => {
    try {
      const response = await axios.get("http://localhost:8080/pharmatrack/categories");
      set({ categories: response.data, loading: false });
    } catch (error) {
      set({ error: error.message || "Failed to fetch medicine categories", loading: false });
    }
  },

  // Fetch medicines from API
  fetchMedicines: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get("http://localhost:8080/pharmatrack/medicines");
      set({ medicines: response.data, loading: false });
    } catch (err) {
      set({ error: err.message || "Failed to fetch medicines", loading: false });
    }
  },

  fetchColumns: async () => {
    try {
      const res = await axios.get("http://localhost:8080/pharmatrack/medicines/columns");
      set({ columnArray: res.data });
      return res.data;
    } catch (err) {
      set({ error: err.message, loading: false });
    }

  },

  // Add new medicine
  addMedicine: async (medicine) => {
    try {
      const response = await axios.post("http://localhost:8080/pharmatrack/medicines", medicine);
      set({ addMedicineResStatus: response.status });
      console.log("Inside AddMedicine \n Added response : " , response);
      console.log("Status : " + response.status);
      await get().fetchMedicines();
    } catch (err) {
      console.error("Failed to add medicine:", err);
    }
  },

  // Delete medicine
  deleteMedicine: async (id) => {
    try {
      await axios.delete(`https://your-api.com/medicines/${id}`);
      set((state) => ({ medicines: state.medicines.filter((m) => m.id !== id) }));
    } catch (err) {
      console.error("Failed to delete medicine:", err);
    }
  },

  // Update medicine
  updateMedicine: async (id, updatedData) => {
    try {
      const response = await axios.put(`https://your-api.com/medicines/${id}`, updatedData);
      set((state) => ({
        medicines: state.medicines.map((m) =>
          m.id === id ? response.data : m
        ),
      }));
    } catch (err) {
      console.error("Failed to update medicine:", err);
    }
  },
}));
