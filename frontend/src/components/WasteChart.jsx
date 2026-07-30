import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function WasteChart() {
  const { scanHistory } = useContext(AppContext);

  const recyclable = scanHistory.filter(
    (scan) => scan.category === "Recyclable Waste"
  ).length;

  const organic = scanHistory.filter(
    (scan) => scan.category === "Organic Waste"
  ).length;

  const hazardous = scanHistory.filter(
    (scan) => scan.category === "Hazardous Waste"
  ).length;

  const other = scanHistory.filter(
    (scan) =>
      scan.category !== "Recyclable Waste" &&
      scan.category !== "Organic Waste" &&
      scan.category !== "Hazardous Waste"
  ).length;

  const data = [
    {
      name: "Recyclable",
      value: recyclable,
    },
    {
      name: "Organic",
      value: organic,
    },
    {
      name: "Hazardous",
      value: hazardous,
    },
    {
      name: "Other",
      value: other,
    },
  ].filter((item) => item.value > 0);

  const COLORS = [
    "#22c55e",
    "#16a34a",
    "#ef4444",
    "#3b82f6",
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 h-full flex flex-col">

      <h2 className="text-2xl font-bold mb-5">
        AI Waste Classification Distribution
      </h2>

      <div className="flex-grow flex items-center justify-center">
        {scanHistory.length === 0 ? (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={[{ name: "No Data", value: 1 }]}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                fill="#e5e7eb"
                stroke="none"
              />
              <Tooltip formatter={() => ["No scans yet", "Status"]} />
              <Legend layout="vertical" verticalAlign="middle" align="right" />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                outerRadius={140}
                label
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend layout="vertical" verticalAlign="middle" align="right" />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  );
}

export default WasteChart;
