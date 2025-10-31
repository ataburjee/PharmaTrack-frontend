import { createContext, useContext, useState, useEffect } from "react";

const MedicineContext = createContext();

export function MedicineProvider({ children }) {
  const [medicines, setMedicines] = useState([]);

  // Mock initial data
  useEffect(() => {
    const initial = [
      { id: 1, name: "Paracetamol", category: "Painkiller", brand: "ABC Pharma", quantity: 50, expiry: "2025-11-10" },
      { id: 2, name: "Amoxicillin", category: "Antibiotic", brand: "XYZ Pharma", quantity: 20, expiry: "2025-09-30" },
      { id: 3, name: "Cetirizine", category: "Antihistamine", brand: "MediCorp", quantity: 0, expiry: "2025-12-15" },
      { id: 4, name: "Ibuprofen", category: "Painkiller", brand: "HealWell", quantity: 8, expiry: "2025-10-25" },
      { id: 5, name: "Azithromycin", category: "Antibiotic", brand: "SunPharma", quantity: 15, expiry: "2025-11-30" },
    ];
    setMedicines(initial);
  }, []);

  return (
    <MedicineContext.Provider value={{ medicines, setMedicines }}>
      {children}
    </MedicineContext.Provider>
  );
}

export const useMedicines = () => useContext(MedicineContext);
