import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { FaRoute, FaPlay, FaPause, FaRedo, FaInfoCircle, FaBell } from "react-icons/fa";

function AIControlPanel() {
  const { 
    bins, 
    setRouteBins, 
    setRouteGenerated, 
    routeGenerated, 
    collectionStarted, 
    setCollectionStarted, 
    collectedBins, 
    routeBins,
    distanceTravelled,
    eta
  } = useContext(AppContext);

  const generateRoute = () => {
    const overflowing = bins.filter(b => b.fill >= 90).sort((a, b) => b.fill - a.fill);
    setRouteBins(overflowing);
    setRouteGenerated(true);
  };

  const resetRoute = () => {
    setRouteGenerated(false);
    setRouteBins([]);
    setCollectionStarted(false);
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6 text-green-800">AI Command Center</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button 
          onClick={generateRoute}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <FaRoute /> Generate AI Route
        </button>
        <button 
          onClick={() => setCollectionStarted(!collectionStarted)}
          disabled={!routeGenerated || collectedBins === routeBins.length}
          className={`${!routeGenerated ? 'bg-gray-400' : collectionStarted ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors`}
        >
          {collectionStarted ? <><FaPause /> Pause</> : <><FaPlay /> Start Collection</>}
        </button>
      </div>
      <button 
          onClick={resetRoute}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 mb-6 transition-colors"
        >
          <FaRedo /> Reset Route
      </button>

      <div className="flex-grow">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><FaInfoCircle /> Route Summary</h3>
        <div className="bg-green-50 p-4 rounded-xl border border-green-100 mb-4">
          <p className="flex justify-between mb-2"><span>Status:</span> <span className="font-semibold">{routeGenerated ? (collectionStarted ? "In Progress" : "Route Generated") : "Standby"}</span></p>
          <p className="flex justify-between mb-2"><span>Overflow Bins:</span> <span className="font-semibold">{routeBins.length}</span></p>
          <p className="flex justify-between mb-2"><span>Collected:</span> <span className="font-semibold">{collectedBins} / {routeBins.length}</span></p>
          <p className="flex justify-between mb-2"><span>Distance:</span> <span className="font-semibold">{distanceTravelled.toFixed(1)} km</span></p>
          <p className="flex justify-between"><span>ETA:</span> <span className="font-semibold">{eta} min</span></p>
        </div>

        <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><FaBell /> Alerts</h3>
        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
          {bins.filter(b => b.fill >= 90).map((b, i) => (
            <p key={i} className="text-sm text-red-700 mb-1">• {b.name} is overflowing ({b.fill}%)</p>
          ))}
          {bins.filter(b => b.fill >= 90).length === 0 && <p className="text-sm text-green-700">No overflow alerts.</p>}
        </div>
      </div>
    </div>
  );
}

export default AIControlPanel;
