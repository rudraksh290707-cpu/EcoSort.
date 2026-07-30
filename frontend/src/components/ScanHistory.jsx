import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function ScanHistory() {

  const { scanHistory } = useContext(AppContext);

  return (

    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Recent AI Scans
      </h2>

      {scanHistory.length === 0 ? (

        <p className="text-gray-500">
          No scans yet.
        </p>

      ) : (

        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">

          {scanHistory.map((scan) => (

            <div
              key={scan.id}
              className="border rounded-xl p-4 hover:bg-green-50 transition"
            >

              <h3 className="text-xl font-bold capitalize">
                {scan.object}
              </h3>

              <p>
                ♻ Category:
                <b> {scan.category}</b>
              </p>

              <p>
                🗑 Bin:
                <b> {scan.bin}</b>
              </p>

              <p>
                🎯 Confidence:
                <b> {scan.confidence}</b>
              </p>

              <p className="text-sm text-gray-500 mt-2">
                🕒 {scan.time}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default ScanHistory;
