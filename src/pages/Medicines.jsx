import { useEffect, useState, useRef } from "react";
import {
  FiPlus,
  FiEdit,
  FiTrash,
  FiBox,
  FiGrid,
  FiList,
  FiX,
  FiActivity,
  FiHeart,
  FiSun,
  FiEye,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { MedicineStore } from "../store/MedicineStore";
import { toast } from "react-toastify";
import PharmaTrackTable from "../components/PharmaTrackTable";

export default function Medicines() {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [viewMode, setViewMode] = useState("table");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [columns, setColumns] = useState([]);

  const { medicines, fetchMedicines, categories, fetchMedicineCategories, addMedicine, addMedicineResStatus, fetchColumns, loading, error } = MedicineStore();

  useEffect(() => {
    const loadData = async () => {
      fetchMedicines();
      fetchMedicineCategories();
      const columnArray = await fetchColumns();
      const formattedColumnArray = columnArray.map((col) => {
        if(col.accessorKey === "price") {
          return {
            ...col,
            cell: ({getValue}) => {
              return ( <span className={`text-green-600 font-medium rounded-full`} > ₹ { getValue() } </span> );
            }
          }
        }
        if(col.accessorKey === "quantity") {
          return {
            ...col,
            cell: ({getValue}) => {
              return ( <span className={`text-violet-600 font-medium rounded-full`} > ₹ { getValue() } </span> );
            }
          }
        }
        return col;
      })
      setColumns(formattedColumnArray);
    };
  
    loadData();
  }, []);

  const [newMedicine, setNewMedicine] = useState({
    name: "",
    category: "Painkiller",
    brand: "",
    quantity: "",
    price: "",
    expiry: "",
  });

  
  const filtered = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (med) => {
    const today = new Date();
    const expiry = new Date(med.expiry);
    const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (med.quantity === 0) return { text: "Out of Stock", class: "bg-red-500 text-white" };
    if (daysLeft < 0) return { text: "Expired", class: "bg-red-500 text-white" };
    if (daysLeft <= 30) return { text: "Expiring Soon", class: "bg-yellow-500 text-white" };
    if (med.quantity <= 10) return { text: "Low Stock", class: "bg-orange-500 text-white" };
    return { text: "In Stock", class: "bg-green-500 text-white" };
  };

  const handleDelete = (id) => {
    // if (window.confirm("Are you sure you want to delete this medicine?")) {
    //   setMedicines(medicines.filter((m) => m.id !== id));
    //   toast.success("Medicine deleted successfully!");
    // }
  };

  const handleEdit = (m) => {
    setEditingId(m.id);
    setEditForm(m);
  };

  const handleSave = () => {
    // setMedicines(
    //   medicines.map((m) => (m.id === editingId ? { ...m, ...editForm } : m))
    // );
    // setEditingId(null);
    // setEditForm({});
    // toast.success("Medicine updated!");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleAddMedicine = async() => {
    if (!newMedicine.name || !newMedicine.brand || !newMedicine.expiry) {
      toast.error("Please fill all required fields!");
      return;
    }
    addMedicine(newMedicine);
    addMedicineResStatus == 200 ? toast.success("Medicine added successfully!") : toast.error("Internal error...!");
    handleCloseDrawer();
  };

  const handleOpenDrawer = () => setIsDrawerOpen(true);
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setNewMedicine({
      name: "",
      category: "Painkiller",
      brand: "",
      quantity: 0,
      expiry: "",
    });
  };

  const categoryVisuals = {
    PAINKILLER: {
      gradient: "from-sky-400 to-indigo-300",
      icon: <FiEye />,
      iconBg: "bg-blue-100 text-blue-600",
    },
    ANTIBIOTIC: {
      gradient: "from-pink-400 to-red-300",
      icon: <FiActivity />,
      iconBg: "bg-red-100 text-red-600",
    },
    ANTIFUNGAL: {
      gradient: "from-lime-400 to-lime-600",
      icon: <FiActivity />,
      iconBg: "bg-lime-100 text-lime-600",
    },
    ANTIHISTAMINE: {
      gradient: "from-violet-500 to-blue-400",
      icon: <FiHeart />,
      iconBg: "bg-green-100 text-green-600",
    },
    VITAMIN: {
      gradient: "from-teal-400 to-orange-400",
      icon: <FiSun />,
      iconBg: "bg-yellow-100 text-yellow-600",
    },
  };

  return (
    // <div className="px-6 py-3 bg-gradient-to-b from-gray-50 to-white min-h-screen">
    <div className="px-6 py-3 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiBox className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Medicine Inventory
          </span>
        </h1>
          <p className="text-gray-400 text-sm">
            Monitor your pharmacy stock and expiry in real time.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex p-1 rounded-xl">
            <button
              onClick={() => setViewMode("table")}
              className={`p-2 rounded-lg mx-1 ${
                viewMode === "table"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              <FiList className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${
                viewMode === "grid"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              <FiGrid className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={handleOpenDrawer}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
          >
            <FiPlus className="w-4 h-4" /> Add Medicine
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {categories.map((cat) => {
          const visual = categoryVisuals[cat.code] || {
            gradient: "from-gray-400 to-gray-500",
            icon: <FiPlus />,
            iconBg: "bg-gray-100 text-gray-600",
          };

          const total = medicines.filter((m) => m.categoryId === cat.id).length;
          const lowStock = medicines.filter(
            (m) => m.categoryId === cat.id && m.quantity > 0 && m.quantity <= 10
          ).length;
          const expiringSoon = medicines.filter((m) => {
            const daysLeft = (new Date(m.expiry) - new Date()) / (1000 * 60 * 60 * 24);
            return m.category === cat.name && daysLeft > 0 && daysLeft <= 30;
          }).length;
          const outOfStock = medicines.filter(
            (m) => m.category === cat.name && m.quantity === 0
          ).length;

          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`relative overflow-hidden p-4 rounded-xl bg-gradient-to-r ${visual.gradient} text-white shadow-md flex flex-col justify-between transition-all duration-300`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-medium opacity-80">{cat.name}</p>
                  <h2 className="text-xl font-bold mt-1">{total}</h2>
                </div>
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${visual.iconBg} text-xl opacity-80 animate-pulse`}
                >
                  {visual.icon}
                </div>
              </div>

              {/* Stock stats */}
              <div className="grid grid-cols-2 gap-1 text-xs opacity-90 mt-1">
                <div className="flex justify-between">
                  <span>Low Stock:</span>
                  <span>{lowStock}</span>
                </div>
                <div className="flex justify-between">
                  <span>Expiring Soon:</span>
                  <span>{expiringSoon}</span>
                </div>
                <div className="flex justify-between">
                  <span>Out of Stock:</span>
                  <span>{outOfStock}</span>
                </div>
                <div className="flex justify-between">
                  <span>In Stock:</span>
                  <span>{total - outOfStock}</span>
                </div>
              </div>

              {/* Footer / Progress */}
              <div className="mt-3">
                <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-1.5 bg-white rounded-full"
                    style={{
                      width: `${total ? ((total - outOfStock) / total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <p className="text-[10px] mt-1 opacity-70">Stock Availability</p>
              </div>

              {/* Decorative circles */}
              <div className="absolute -bottom-5 -right-5 w-20 h-20 rounded-full bg-white opacity-10 pointer-events-none"></div>
              <div className="absolute -top-5 -left-5 w-20 h-20 rounded-full bg-white opacity-10 pointer-events-none"></div>
            </motion.div>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm mt-8 p-4">
        <input
          type="text"
          placeholder="Search by name, category, or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Medicine Display - Table or Grid View */}
      {viewMode === "table" ? (
        /* Table View */
        <PharmaTrackTable columns={columns} data={medicines} globalFilter={search} onRowClick={(order) => {
          setSelectedOrder(order);
          setIsDrawerOpen(true);
        }}/>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((med) => {
            const status = getStatusBadge(med);
            const isEditing = editingId === med.id;

            return (
              <motion.div
          key={med.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          {/* Card Header */}
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition">
                <FiBox className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900">{med.name}</h3>
                <p className="text-xs text-gray-500">ID: {med.id}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(med)}
                className="p-1.5 rounded-lg bg-blue-100 hover:bg-blue-200 transition border-none"
                title="Edit"
              >
                <FiEdit className="text-blue-600 w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(med.id)}
                className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 transition border-none"
                title="Delete"
              >
                <FiTrash className="text-red-600 w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 mb-3" />

          {/* Card Body */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="font-medium text-gray-900">{med.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Brand:</span>
              <span className="font-medium text-gray-900">{med.brand}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Quantity:</span>
              <span
                className={`font-semibold ${
                  med.quantity <= 10 ? "text-red-500" : "text-green-600"
                }`}
              >
                {med.quantity}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Expiry:</span>
              <span className="font-medium text-gray-900">
                {new Date(med.expiry).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Footer / Status */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-gray-600 text-sm font-medium">Status:</span>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                status.text === "In Stock"
                  ? "bg-green-100 text-green-700"
                  : status.text === "Expired"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {status.text}
            </span>
          </div>
        </motion.div>

            );
          })}
        </div>

      )}
      
      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-center py-12">
            <FiBox className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No medicines found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {search ? "Try adjusting your search criteria." : "Get started by adding a new medicine."}
            </p>
            {!search && (
              <div className="mt-6">
                <button
                  onClick={handleOpenDrawer}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <FiPlus className="w-4 h-4" />
                  Add Medicine
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}