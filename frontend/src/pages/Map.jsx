import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import useScrollReveal from "../hooks/useScrollReveal";
import {
  FaMapMarkerAlt,
  FaRecycle,
  FaTrash,
  FaLeaf,
  FaExclamationTriangle,
} from "react-icons/fa";

function Map() {
  const [loaded, setLoaded] = useState(false);
  const [binsRef, binsVisible] = useScrollReveal(0.1);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const bins = [
    {
      name: "Bin A",
      type: "Plastic",
      level: "35%",
      color: "bg-green-500",
      location: "Main Gate",
    },
    {
      name: "Bin B",
      type: "Organic",
      level: "72%",
      color: "bg-yellow-500",
      location: "Food Court",
    },
    {
      name: "Bin C",
      type: "Paper",
      level: "95%",
      color: "bg-red-500",
      location: "Library",
    },
    {
      name: "Bin D",
      type: "Hazardous",
      level: "18%",
      color: "bg-blue-500",
      location: "Engineering Block",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100 to-green-200">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 pt-24 pb-12">

        <h1 className={`text-5xl font-bold text-green-700 transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Smart Bin Locator
        </h1>

        <p className={`text-gray-600 mt-3 transition-all duration-700 ease-out delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Monitor smart bins and nearby recycling locations.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* Map Placeholder */}

          <div className={`lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-10 scale-95"}`} style={{ transitionDelay: "400ms" }}>

            <div className="h-[550px] rounded-3xl bg-green-100 relative overflow-hidden">

              <div className={`absolute top-20 left-24 transition-all duration-500 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} style={{ transitionDelay: "800ms" }}>
                <FaMapMarkerAlt
                  className="text-red-600 hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce"
                  size={40}
                />
              </div>

              <div className={`absolute top-52 left-72 transition-all duration-500 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} style={{ transitionDelay: "1000ms" }}>
                <FaMapMarkerAlt
                  className="text-green-700 hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce"
                  size={40}
                  style={{ animationDelay: "200ms" }}
                />
              </div>

              <div className={`absolute bottom-28 right-32 transition-all duration-500 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} style={{ transitionDelay: "1200ms" }}>
                <FaMapMarkerAlt
                  className="text-blue-700 hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce"
                  size={40}
                  style={{ animationDelay: "400ms" }}
                />
              </div>

              <div className={`absolute bottom-16 left-32 transition-all duration-500 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} style={{ transitionDelay: "1400ms" }}>
                <FaMapMarkerAlt
                  className="text-yellow-600 hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce"
                  size={40}
                  style={{ animationDelay: "600ms" }}
                />
              </div>

              <div className="flex h-full justify-center items-center">

                <div className="text-center">

                  <FaRecycle
                    size={90}
                    className="mx-auto text-green-700"
                  />

                  <h2 className="text-3xl font-bold mt-5">
                    Interactive Smart Map
                  </h2>

                  <p className="text-gray-600 mt-3">
                    Google Maps integration can be added later.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Smart Bin List */}

          <div ref={binsRef} className={`bg-white rounded-3xl shadow-xl p-6 transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95"}`} style={{ transitionDelay: "600ms" }}>

            <h2 className="text-2xl font-bold mb-6">
              Smart Bin Status
            </h2>

            {bins.map((bin, index) => (
              <div
                key={index}
                className={`border rounded-2xl p-4 mb-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${binsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: binsVisible ? "0ms" : `${index * 150}ms`, transitionDuration: "500ms" }}
              >
                <div className="flex justify-between">

                  <div>

                    <h3 className="font-bold text-lg">
                      {bin.name}
                    </h3>

                    <p className="text-gray-500">
                      {bin.location}
                    </p>

                  </div>

                  <FaTrash
                    className="text-green-600 hover:scale-110 transition-transform duration-300"
                    size={28}
                  />

                </div>

                <p className="mt-3">
                  Waste Type: <b>{bin.type}</b>
                </p>

                <div className="w-full bg-gray-200 rounded-full h-3 mt-3 overflow-hidden">

                  <div
                    className={`${bin.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: binsVisible ? bin.level : "0%" }}
                  ></div>

                </div>

                <p className="mt-2 font-semibold">
                  Fill Level: {bin.level}
                </p>

              </div>
            ))}

            <div className={`bg-red-50 rounded-2xl p-5 mt-6 transition-all duration-500 ${binsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: "600ms" }}>

              <div className="flex items-center gap-3">

                <FaExclamationTriangle className="text-red-600 animate-pulse" />

                <h3 className="font-bold">
                  Overflow Alert
                </h3>

              </div>

              <p className="mt-2 text-gray-700">
                Bin C is above 90% capacity.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Map;
