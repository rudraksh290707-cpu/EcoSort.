import { useRef } from "react";
import Webcam from "react-webcam";
import { FaCamera, FaTimes } from "react-icons/fa";

function CameraScanner({ onCapture, onClose }) {
  const webcamRef = useRef(null);

  const capture = async () => {
    const screenshot = webcamRef.current.getScreenshot();

    if (!screenshot) return;

    const blob = await fetch(screenshot).then((res) => res.blob());

    const file = new File([blob], "camera.jpg", {
      type: "image/jpeg",
    });

    onCapture(file, screenshot);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-3xl shadow-2xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-bold text-green-700">
            EcoSort AI Scanner
          </h2>

          <button onClick={onClose}>
            <FaTimes size={26} />
          </button>

        </div>

        <p className="text-center text-gray-500 mb-6">
          Place the waste item inside the frame
        </p>

        <div className="relative rounded-3xl overflow-hidden border-4 border-green-500">

          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            className="w-full"
            videoConstraints={{
              facingMode: "environment",
            }}
          />

          {/* Scanner Frame */}

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">

            <div className="border-4 border-white rounded-2xl w-72 h-72"></div>

          </div>

          {/* Animated Scan Line */}

          <div className="absolute left-0 right-0 h-1 bg-green-400 animate-pulse top-1/2"></div>

        </div>

        <div className="flex justify-center gap-5 mt-8">

          <button
            onClick={capture}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl flex items-center gap-2"
          >
            <FaCamera />

            Capture
          </button>

          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 px-8 py-3 rounded-xl"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default CameraScanner;
