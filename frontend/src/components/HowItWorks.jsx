import { FaRobot, FaMapMarkerAlt, FaChartPie } from "react-icons/fa";
import useScrollReveal from "../hooks/useScrollReveal";

function HowItWorks() {
  const [ref, isVisible] = useScrollReveal(0.1);

  const steps = [
    {
      icon: <FaRobot />,
      title: "1. AI Classification",
      desc: "Snap a picture of your waste. Our smart AI instantly analyzes the image to classify it as recyclable, organic, or hazardous, and tells you exactly which bin it belongs in.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "2. Smart Bin Locator",
      desc: "Find the nearest smart bins on campus using our interactive map. Each bin monitors its own fill level in real-time, sending overflow alerts when they reach capacity.",
    },
    {
      icon: <FaChartPie />,
      title: "3. Live Dashboard",
      desc: "Every scan and bin status is tracked on our live dashboard. We provide powerful analytics on waste collection, helping authorities optimize their waste management operations.",
    },
  ];

  return (
    <section ref={ref} id="how-it-works" className="px-10 py-24 bg-green-100 relative text-center">
      <h2 className={`text-4xl font-bold text-green-700 mb-16 transition-all duration-600 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        How EcoSort Works
      </h2>

      <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex flex-col items-center bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
            style={{ transitionDelay: isVisible ? "0ms" : `${index * 200}ms`, transitionDuration: "600ms" }}
          >
            <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-4xl mb-6 hover:bg-green-100 hover:scale-110 transition-all duration-300">
              {step.icon}
            </div>
            <h3 className="text-2xl font-bold text-green-800 mb-4">{step.title}</h3>
            <p className="text-gray-600 text-lg">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
