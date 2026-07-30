import Navbar from "../components/Navbar";
import WasteChart from "../components/WasteChart";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import ScanHistory from "../components/ScanHistory";
import useScrollReveal from "../hooks/useScrollReveal";

function Dashboard() {
  const { stats, scanHistory } = useContext(AppContext);
  const [loaded, setLoaded] = useState(false);
  const [chartsRef, chartsVisible] = useScrollReveal(0.1);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const statCards = [
    { label: "Waste Collected", value: `${stats.waste} kg`, color: "text-green-600" },
    { label: "Smart Bins", value: "48", color: "text-green-600" },
    { label: "AI Classifications", value: scanHistory.length, color: "text-green-600" },
    { label: "Overflow Alerts", value: "3", color: "text-red-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100 to-green-200">
      <Navbar />

      <div className="p-10 pt-24">
        <h1 className={`text-5xl font-bold text-green-700 transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          EcoSort Dashboard
        </h1>

        <p className={`text-gray-500 mt-2 transition-all duration-700 ease-out delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Live monitoring of waste collection.
        </p>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-10">
          {statCards.map((card, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${loaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
              style={{ transitionDelay: loaded ? "0ms" : `${300 + index * 150}ms`, transitionDuration: "600ms" }}
            >
              <p className="text-gray-500">{card.label}</p>
              <h2 className={`text-4xl font-bold ${card.color} mt-2`}>
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Chart & History */}
        <div ref={chartsRef} className="grid lg:grid-cols-2 gap-8 mt-10">
          <div className={`transition-all duration-700 ease-out ${chartsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <WasteChart />
          </div>
          <div className={`transition-all duration-700 ease-out delay-200 ${chartsVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <ScanHistory />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
