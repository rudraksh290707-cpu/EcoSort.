import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { FaTruck, FaCheckCircle, FaExclamationTriangle, FaTrashAlt, FaRecycle, FaChartBar } from "react-icons/fa";

function DashboardStats() {
  const { bins, collectionStarted } = useContext(AppContext);

  const healthyBins = bins.filter(b => b.fill < 70).length;
  const warningBins = bins.filter(b => b.fill >= 70 && b.fill < 90).length;
  const overflowBins = bins.filter(b => b.fill >= 90).length;
  const avgFill = Math.round(bins.reduce((acc, b) => acc + b.fill, 0) / bins.length);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaTruck className="text-blue-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Active Trucks</h3>
        <p className="text-2xl font-bold">{collectionStarted ? 1 : 0}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaCheckCircle className="text-green-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Healthy Bins</h3>
        <p className="text-2xl font-bold">{healthyBins}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaExclamationTriangle className="text-yellow-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Warning Bins</h3>
        <p className="text-2xl font-bold">{warningBins}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaTrashAlt className="text-red-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Overflow</h3>
        <p className="text-2xl font-bold">{overflowBins}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaChartBar className="text-purple-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Average Fill</h3>
        <p className="text-2xl font-bold">{avgFill}%</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
        <FaRecycle className="text-teal-500 text-3xl mb-2" />
        <h3 className="text-gray-500 text-sm font-semibold">Recycling Centres</h3>
        <p className="text-2xl font-bold">1</p>
      </div>
    </div>
  );
}

export default DashboardStats;
