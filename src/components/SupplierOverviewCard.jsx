import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiEye,
  FiEdit,
  FiTrash,
} from "react-icons/fi";
import ReusableGrid from "./ReusableGrid";

export default function SupplierOverviewCard({ supplier, onView, onEdit, onDelete, onClick }) {
  return (
    <ReusableGrid
      title={supplier.name}
      subtitle={`ID: ${supplier.id}`}
      avatar={supplier.name.charAt(0).toUpperCase()}
      status={supplier.status}
      cardColor="from-blue-100 to-blue-200"
      textColor="text-blue-700"
      footerText={`Added on ${new Date(supplier.createdAt).toLocaleDateString()}`}
      fields={[
        { icon: <FiMail />, value: supplier.email },
        { icon: <FiPhone />, value: supplier.contact },
        { icon: <FiMapPin />, value: supplier.address },
      ]}
      menuActions={[
        { icon: <FiEye />, label: "View", onClick: () => onView(supplier) },
        { icon: <FiEdit />, label: "Edit", onClick: () => onEdit(supplier) },
        {
          icon: <FiTrash />,
          label: "Delete",
          danger: true,
          onClick: () => onDelete(supplier),
        },
      ]}
      onClick={() => onClick(supplier)}
    />
  );
}
