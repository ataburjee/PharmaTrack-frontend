import { FiAlertCircle } from "react-icons/fi";

export default function Alerts() {
  return (
    <div>
      <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiAlertCircle className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Alarts
          </span>
        </h1>
      <p className="text-sm text-gray-400">Monitor important alerts and notifications.</p>
      
      <div className="mt-6 space-y-4">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-red-700">Low Stock Alert</h3>
              <p className="text-gray-600">Medicine XYZ is running low (5 units remaining)</p>
              <p className="text-sm text-gray-500 mt-1">2 hours ago</p>
            </div>
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">High</span>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-yellow-500">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-yellow-700">Expiry Warning</h3>
              <p className="text-gray-600">Medicine ABC expires in 7 days</p>
              <p className="text-sm text-gray-500 mt-1">1 day ago</p>
            </div>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">Medium</span>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-blue-700">New Medicine Added</h3>
              <p className="text-gray-600">Medicine DEF has been added to inventory</p>
              <p className="text-sm text-gray-500 mt-1">3 days ago</p>
            </div>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Info</span>
          </div>
        </div>
      </div>
    </div>
  );
}
