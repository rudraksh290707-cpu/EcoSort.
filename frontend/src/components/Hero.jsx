import waste2 from "../assets/waste2.jpg";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Hero() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}

      <img
        src={waste2}
        alt="Smart waste management"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          object-center
        "
      />



      {/* Dark Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-black/40
        "
      ></div>



      {/* Content */}

      <div
        className="
          relative
          z-10
          min-h-screen
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-6
          text-white
        "
      >

        <h1
          className={`
          text-7xl
          font-bold
          leading-tight
          transition-all duration-700 ease-out
          ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          Smart Waste
          <br />
          Segregation
        </h1>


        <p
          className={`
          mt-6
          max-w-2xl
          text-xl
          text-green-100
          transition-all duration-700 ease-out delay-200
          ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          Upload waste images, classify recyclable materials
          using AI, and help build cleaner, greener cities.
        </p>



        {/* Buttons */}

        <div
          className={`
          mt-10
          flex
          gap-6
          transition-all duration-700 ease-out delay-500
          ${loaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"}
          `}
        >

          <button
            onClick={() => navigate("/classifier")}
            className="
            bg-green-500
            hover:bg-green-600
            px-10
            py-4
            rounded-xl
            text-lg
            font-semibold
            shadow-xl
            hover:scale-105
            hover:shadow-green-500/30
            hover:shadow-2xl
            active:scale-95
            transition-all
            duration-300
            "
          >
            Get Started
          </button>


          <button
            onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
            className="
            border-2
            border-white
            px-10
            py-4
            rounded-xl
            text-lg
            font-semibold
            hover:bg-white
            hover:text-green-700
            hover:shadow-2xl
            hover:shadow-white/20
            active:scale-95
            transition-all
            duration-300
            "
          >
            Live Demo
          </button>


        </div>


      </div>


      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-700 delay-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/80 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>


    </section>
  );
}

export default Hero;
