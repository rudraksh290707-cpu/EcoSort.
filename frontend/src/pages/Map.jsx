import Navbar from "../components/Navbar";
import DashboardStats from "../components/DashboardStats";
import SmartMap from "../components/SmartMap";
import AIControlPanel from "../components/AIControlPanel";

function Map() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100 to-green-200">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-green-800">Municipal Waste Control Center</h1>
          <p className="text-gray-600 mt-2 text-lg">EcoSort AI - Smart City Dashboard</p>
        </header>

        <DashboardStats />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SmartMap />
          </div>
          <div className="lg:col-span-1 h-full">
            <AIControlPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Map;
