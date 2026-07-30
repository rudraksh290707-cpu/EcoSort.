import { predictWaste } from "../services/api";
import UploadCard from "../components/UploadCard";
import PredictionCard from "../components/PredictionCard";
import { useState, useContext, useEffect } from "react";
import Navbar from "../components/Navbar";
import { AppContext } from "../context/AppContext";
import CameraScanner from "../components/CameraScanner";
import { FaCloudUploadAlt, FaRecycle, FaCamera } from "react-icons/fa";

function Classifier() {
  const { addScan } = useContext(AppContext);

  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setImageFile(file);
      setPrediction(null);
    }
  };

  const handleCameraCapture = (file, preview) => {
    setImage(preview);
    setImageFile(file);
    setPrediction(null);
    setShowCamera(false);
  };

  const analyzeImage = async () => {
    if (!imageFile) {
      alert("Please choose an image first.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);

      const data = await predictWaste(imageFile);

      if (data.prediction && data.prediction.length > 0) {
        const result = data.prediction[0];

        let ecoTip = "Please dispose of this waste responsibly.";

        if (result.category === "Recyclable Waste") {
          ecoTip = "Clean the item before placing it in the recycling bin.";
        } else if (result.category === "Organic Waste") {
          ecoTip = "This waste can be composted.";
        } else if (result.category === "Hazardous Waste") {
          ecoTip =
            "Do not throw this in household trash. Take it to a hazardous waste collection centre.";
        }

        setPrediction({
          item: result.object.replace(/_/g, " "),
          confidence: (result.confidence * 100).toFixed(1) + "%",
          category: result.category,
          bin: result.recommended_bin,
          tip: ecoTip,
        });

        addScan({
          object: result.object.replace(/_/g, " "),
          category: result.category,
          confidence: (result.confidence * 100).toFixed(1) + "%",
          bin: result.recommended_bin,
        });
      } else {
        alert("No prediction received from AI.");
      }
    } catch (error) {
      console.error(error);
      alert("Could not connect to the AI backend.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100 to-green-200">
      <Navbar />

      <div className="max-w-6xl mx-auto px-8 pt-24 pb-12">
        <h1 className={`text-5xl font-bold text-green-700 transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          AI Waste Classifier
        </h1>

        <p className={`text-gray-600 mt-3 text-lg transition-all duration-700 ease-out delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Upload an image and let AI identify the waste material.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">

          <div className={`transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-10 scale-95"}`} style={{ transitionDelay: loaded ? "0ms" : "400ms" }}>
            <UploadCard
              image={image}
              handleImage={handleImage}
              analyzeImage={analyzeImage}
              openCamera={() => setShowCamera(true)}
            />
          </div>

          <div className={`transition-all duration-700 ease-out ${loaded ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95"}`} style={{ transitionDelay: loaded ? "0ms" : "600ms" }}>
            <PredictionCard
              prediction={prediction}
              loading={loading}
            />
          </div>

        </div>

      </div>
      {showCamera && (
        <CameraScanner
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}
    </div>
  );
}

export default Classifier;
