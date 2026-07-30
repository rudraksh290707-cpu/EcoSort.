import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {

  const [stats, setStats] = useState({
    waste: 1250,
    classified: 120,
    alerts: 3,
    accuracy: 95,
  });

  // Load scan history from localStorage
  const [scanHistory, setScanHistory] = useState(() => {
    const saved = localStorage.getItem("scanHistory");
    const parsed = saved ? JSON.parse(saved) : null;
    
    if (parsed && parsed.length > 0) {
      return parsed;
    }
    
    return [
      { id: 1, object: "Plastic Water Bottle", category: "Recyclable Waste", confidence: "98.5%", bin: "Blue Bin", time: new Date(Date.now() - 3600000 * 2).toLocaleString() },
      { id: 2, object: "Banana Peel", category: "Organic Waste", confidence: "95.2%", bin: "Green Bin", time: new Date(Date.now() - 3600000).toLocaleString() },
      { id: 3, object: "AA Battery", category: "Hazardous Waste", confidence: "99.1%", bin: "Red Bin", time: new Date(Date.now() - 1800000).toLocaleString() },
      { id: 4, object: "Cardboard Box", category: "Recyclable Waste", confidence: "97.3%", bin: "Blue Bin", time: new Date().toLocaleString() }
    ];
  });

  // Save whenever history changes
  useEffect(() => {
    localStorage.setItem(
      "scanHistory",
      JSON.stringify(scanHistory)
    );
  }, [scanHistory]);

  const addWaste = () => {
    setStats((prev) => ({
      ...prev,
      waste: prev.waste + 1,
      classified: prev.classified + 1,
    }));
  };

  const addScan = (scan) => {

    setScanHistory((prev) => [

      {
        ...scan,
        id: Date.now(),
        time: new Date().toLocaleString(),
      },

      ...prev,

    ]);

    addWaste();
  };

  const deleteScan = (id) => {
    setScanHistory((prev) => prev.filter((scan) => scan.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        stats,
        scanHistory,
        addScan,
        deleteScan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
