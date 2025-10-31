import { useEffect, useState } from "react";
import { FiTruck, FiUser, FiPlus, FiList, FiGrid } from "react-icons/fi";
import { useSupplierStore } from "../store/SupplierStore";
import { toast } from "react-toastify";

import SupplierOverviewCard from "../components/SupplierOverviewCard";
import SupplierDetailModal from "../components/SupplierDetailModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import SuppliersTable from "../components/PharmaTrackTable";

export default function Suppliers() {
  const { suppliers, fetchSuppliers, addSupplier, deleteSupplier, updateSupplier, fetchColumns } = useSupplierStore();
  const [search, setSearch] = useState("");
  const [isAddSupplierOpen, setIsAddSupplierOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      await fetchSuppliers();
      console.log("Current supplier : ", selectedSupplier);
  
      const columnArray = await fetchColumns();
      const formattedColumnArray = columnArray.map((col) => {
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
  }, [isEditing, selectedSupplier]);  

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.contact.includes(search)
  );

  const handleDeleteForModal = (supplier) => {
    setSelectedSupplier(supplier);
    setIsDeleteModalOpen(true);
    setIsDrawerOpen(false);
  };

  const handleUpdate = async (id, supplierPayload) => {
    const { updateStatus } = await updateSupplier(id, supplierPayload);
    updateStatus === 200 ? toast.success("Supplier updated successfully") : toast.error("Internal error...!");
    setSelectedSupplier(null);
    setIsEditing(false);
  };

  const handleDelete = async (id) => {
    console.log("Inside delete, id : ", id);
    const { deleteStatus, deleteResponse } = await deleteSupplier(id);
    deleteStatus === 200 ? toast.success(deleteResponse) : toast.error("Internal error...!");
    setSelectedSupplier(null);
    setIsDeleteModalOpen(false);
    setIsDrawerOpen(false);
  };

  const handleAdd = async (newSupplier) => {
    const resStatus = await addSupplier(newSupplier);
    resStatus === 200
      ? toast.success("Supplier added successfully!")
      : toast.error("Internal error...!");
    setIsDrawerOpen(false);
    setSelectedSupplier(null);
  };

  const handleClose = () => {
    console.log("onClose clicked...");
    setSelectedSupplier(null);
    setIsEditing(false);
    setIsAddSupplierOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-white px-6 py-3">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
      <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiTruck className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Supplier Management
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="🔍 Search suppliers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-72 px-4 py-2.5 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 backdrop-blur text-sm transition-all"
          />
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
          <button
            onClick={() => {
              setIsAddSupplierOpen(true); setIsDrawerOpen(true)}}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            <FiPlus className="w-4 h-4" />
            <span className="text-sm font-medium">Add Supplier</span>
          </button>
          
        </div>
      </div>

      {/* Grid and Table view */}
      {
        filteredSuppliers.length > 0 ? viewMode == "grid" ? (
          // Tenstack table
          <SuppliersTable
            columns={columns}
            data={suppliers}
            globalFilter={search}
            onRowClick={(supplier) => {
              setSelectedSupplier(supplier);
              setIsDrawerOpen(true);
            }}
          />
        ) : (
          // Grid view
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredSuppliers.map((supplier) => (
              <SupplierOverviewCard
                  key={supplier.id}
                  supplier={supplier}
                  onView={() => setSelectedSupplier(supplier)}
                  onEdit={() => {
                      setSelectedSupplier(supplier);
                      setIsEditing(true);
                      setIsDrawerOpen(true);
                  }}
                  onDelete={handleDeleteForModal}
                  onClick={() => {
                      console.log("clicked...");
                      setIsDrawerOpen(true);
                      setSelectedSupplier(supplier);
                  }}
              />
            ))}
          </div>
        ) : (
          // When Supplier not found
          <div className="flex flex-col items-center justify-center text-gray-500 py-24">
            <FiUser className="text-6xl mb-4 text-gray-400" />
            <p className="text-lg font-medium">No suppliers found</p>
            <p className="text-sm text-gray-400">Try adjusting your search or add a new one.</p>
          </div>
        )
      }

      {/* Edit / Detail Modal */}
      {isDrawerOpen && (selectedSupplier || isAddSupplierOpen) && (
        <SupplierDetailModal
          supplier={selectedSupplier}
          setSupplier={setSelectedSupplier}
          onClose={handleClose}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          onUpdate={handleUpdate}
          onDelete={handleDeleteForModal}
          onAdd={handleAdd}
        />
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {setIsDeleteModalOpen(false); setSelectedSupplier(null);}}
        onConfirm={() => handleDelete(selectedSupplier?.id)}
      />

    </div>
  );
}
