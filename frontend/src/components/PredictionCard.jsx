import { FaRecycle } from "react-icons/fa";

function PredictionCard({ prediction, loading }) {

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
        AI Prediction
      </h2>


      {loading ? (

        <div className="flex flex-col justify-center items-center h-[420px]">

          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>

          <p className="mt-6 text-xl font-semibold">
            AI is analyzing...
          </p>

        </div>


      ) : prediction ? (

        <>

          <div className="flex justify-center">
            <FaRecycle
              size={90}
              className="text-green-600"
            />
          </div>


          <h2 className="text-center text-3xl font-bold mt-5 capitalize">
            {prediction.item}
          </h2>


          <p className="text-center text-green-600 mt-2 font-semibold">
            Confidence: {prediction.confidence}
          </p>


          <p className="text-center text-blue-600 mt-2 font-bold">
            Category: {prediction.category}
          </p>


          <div className="mt-8 bg-green-50 p-5 rounded-xl">

            <h3 className="font-bold">
              Recommended Bin
            </h3>

            <p className="mt-2">
              Dispose in the <b>{prediction.bin}</b>.
            </p>

          </div>


          <div className="mt-5 bg-yellow-50 p-5 rounded-xl">

            <h3 className="font-bold">
              Eco Tip 🌱
            </h3>

            <p className="mt-2">
              {prediction.tip}
            </p>

          </div>

        </>


      ) : (

        <div className="flex flex-col justify-center items-center h-[420px] text-gray-400">

          <FaRecycle
            size={80}
            className="text-green-300"
          />

          <p className="mt-6 text-lg">
            Upload an image and click
          </p>

          <p className="font-bold">
            Analyze Image
          </p>

        </div>

      )}

    </div>
  );
}

export default PredictionCard;
