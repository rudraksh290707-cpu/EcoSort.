import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {

  const [stats, setStats] = useState({
    waste: 1250,
    classified: 120,
    alerts: 3,
    accuracy: 95,
  });

  const [scanHistory, setScanHistory] = useState(() => {
    const saved = localStorage.getItem("scanHistory");
    const parsed = saved ? JSON.parse(saved) : null;
    if (parsed && parsed.length > 0) return parsed;
    return [
      { id: 1, object: "Plastic Water Bottle", category: "Recyclable Waste", confidence: "98.5%", bin: "Blue Bin", time: new Date(Date.now() - 3600000 * 2).toLocaleString() },
      { id: 2, object: "Banana Peel", category: "Organic Waste", confidence: "95.2%", bin: "Green Bin", time: new Date(Date.now() - 3600000).toLocaleString() },
      { id: 3, object: "AA Battery", category: "Hazardous Waste", confidence: "99.1%", bin: "Red Bin", time: new Date(Date.now() - 1800000).toLocaleString() },
      { id: 4, object: "Cardboard Box", category: "Recyclable Waste", confidence: "97.3%", bin: "Blue Bin", time: new Date().toLocaleString() }
    ];
  });

  useEffect(() => {
    localStorage.setItem("scanHistory", JSON.stringify(scanHistory));
  }, [scanHistory]);

  const addWaste = () => {
    setStats((prev) => ({ ...prev, waste: prev.waste + 1, classified: prev.classified + 1 }));
  };

  const addScan = (scan) => {
    setScanHistory((prev) => [{ ...scan, id: Date.now(), time: new Date().toLocaleString() }, ...prev]);
    addWaste();
  };

  const deleteScan = (id) => {
    setScanHistory((prev) => prev.filter((scan) => scan.id !== id));
  };

  // Smart Bin System
  const initialBins = [
    { id: 1, name: "Bin A", location: "Main Gate", type: "Plastic", fill: 35, lat: 28.6139, lng: 77.2090 },
    { id: 2, name: "Bin B", location: "Food Court", type: "Organic", fill: 92, lat: 28.6145, lng: 77.2085 },
    { id: 3, name: "Bin C", location: "Library", type: "Paper", fill: 95, lat: 28.6135, lng: 77.2100 },
    { id: 4, name: "Bin D", location: "Engineering Block", type: "Hazardous", fill: 18, lat: 28.6140, lng: 77.2110 },
  ];

  const [bins, setBins] = useState(initialBins);
  const [routeGenerated, setRouteGenerated] = useState(false);
  const [routeBins, setRouteBins] = useState([]);
  const [collectionStarted, setCollectionStarted] = useState(false);
  const [truckPosition, setTruckPosition] = useState([28.6100, 77.2000]); // starting position
  const [currentDestination, setCurrentDestination] = useState(null);
  const [collectedBins, setCollectedBins] = useState(0);
  const [distanceTravelled, setDistanceTravelled] = useState(0);
  const [eta, setEta] = useState(0);

  // Live Bin Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setBins(prevBins => 
        prevBins.map(bin => ({
          ...bin,
          fill: Math.min(100, Math.max(5, bin.fill + Math.floor(Math.random() * 11) - 5))
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Truck Simulation
  useEffect(() => {
    let interval;
    if (collectionStarted && routeBins.length > 0) {
      let currentIndex = collectedBins;
      interval = setInterval(() => {
        if (currentIndex < routeBins.length) {
          const targetBin = routeBins[currentIndex];
          setTruckPosition([targetBin.lat, targetBin.lng]);
          setCurrentDestination(targetBin);
          setCollectedBins(currentIndex + 1);
          setDistanceTravelled(prev => prev + 2.5);
          setEta(routeBins.length - currentIndex - 1);
          setBins(prev => prev.map(b => b.id === targetBin.id ? { ...b, fill: 5 } : b));
          currentIndex++;
        } else {
          setCollectionStarted(false);
          setCurrentDestination(null);
        }
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [collectionStarted, routeBins, collectedBins]);

  return (
    <AppContext.Provider
      value={{
        stats, scanHistory, addScan, deleteScan,
        bins, setBins,
        routeGenerated, setRouteGenerated,
        routeBins, setRouteBins,
        collectionStarted, setCollectionStarted,
        truckPosition, setTruckPosition,
        currentDestination, setCurrentDestination,
        collectedBins, setCollectedBins,
        distanceTravelled, setDistanceTravelled,
        eta, setEta
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
