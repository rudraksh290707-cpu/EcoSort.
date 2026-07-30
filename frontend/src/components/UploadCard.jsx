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
              className="text-blue-600"
            />

            <p className="mt-6 text-gray-500 text-center">
              Drag & Drop or Choose an Image
            </p>
          </>
        )}

        <label className="mt-8 bg-black text-white text-lg font-semibold w-64 px-6 py-3 rounded-full cursor-pointer hover:bg-gray-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">

          🖼️ Choose Image

          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImage}
          />

        </label>

        <button
          onClick={openCamera}
          className="mt-4 bg-black hover:bg-gray-800 text-white text-lg font-semibold w-64 px-6 py-3 rounded-full shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <FaCamera />

          Scan with Camera
        </button>

        <button
          onClick={analyzeImage}
          className="mt-4 bg-black hover:bg-gray-800 text-white text-lg font-semibold w-64 px-6 py-3 rounded-full shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
        >
          ✧₊⁺ Analyze Image
        </button>

      </div>

    </div>
  );
}

export default UploadCard;
