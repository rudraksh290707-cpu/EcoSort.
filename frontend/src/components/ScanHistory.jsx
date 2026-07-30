import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function ScanHistory() {

  const { scanHistory, deleteScan } = useContext(AppContext);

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
              className="border rounded-xl p-4 hover:bg-green-50 transition flex items-start gap-3"
            >

              <div className="flex-1 min-w-0">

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

                <p className="text-sm text-gray-500 mt-2">
                  🕒 {scan.time}
                </p>

              </div>

              <button
                onClick={() => deleteScan(scan.id)}
                className="flex-shrink-0 mt-1 p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 cursor-pointer"
                title="Delete scan"
                aria-label="Delete scan"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default ScanHistory;

