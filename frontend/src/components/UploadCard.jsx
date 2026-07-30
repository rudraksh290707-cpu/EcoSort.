import { FaCloudUploadAlt, FaCamera } from "react-icons/fa";

function UploadCard({
  image,
  handleImage,
  analyzeImage,
  openCamera,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
        Upload Waste
      </h2>

      <div className="border-4 border-dashed border-green-300 rounded-3xl p-6 min-h-[420px] flex flex-col justify-center items-center">

        {image ? (
          <img
            src={image}
            alt="Preview"
            className="h-64 object-contain rounded-xl"
          />
        ) : (
          <>
            <FaCloudUploadAlt
              size={70}
              className="text-green-600"
            />

            <p className="mt-6 text-gray-500 text-center">
              Drag & Drop or Choose an Image
            </p>
          </>
        )}

        <label className="mt-8 bg-green-600 text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-green-700 transition">

          Choose Image

          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImage}
          />

        </label>

        <button
          onClick={openCamera}
          className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition"
        >
          <FaCamera />

          Scan with Camera
        </button>

        <button
          onClick={analyzeImage}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
        >
          Analyze Image
        </button>

      </div>

    </div>
  );
}

export default UploadCard;
