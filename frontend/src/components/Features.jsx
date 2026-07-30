import {
  FaRecycle,
  FaChartLine,
  FaMapMarkedAlt,
  FaRobot,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";
import useScrollReveal from "../hooks/useScrollReveal";

function Features() {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section ref={ref} className="px-10 py-24 pb-20 bg-gradient-to-b from-green-50 to-green-100 relative">

      <h2 className={`text-4xl font-bold text-center text-green-700 mb-12 transition-all duration-600 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        Features
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        <FeatureCard
          icon={<FaRecycle />}
          title="AI Classification"
          description="Detect plastic, paper, metal and organic waste instantly."
          delay={0}
          isVisible={isVisible}
        />

        <FeatureCard
          icon={<FaChartLine />}
          title="Analytics"
          description="Real-time insights into waste collection."
          delay={150}
          isVisible={isVisible}
        />

        <FeatureCard
          icon={<FaMapMarkedAlt />}
          title="Smart Maps"
          description="Locate nearby recycling centers."
          delay={300}
          isVisible={isVisible}
        />

        <FeatureCard
          icon={<FaRobot />}
          title="AI Assistant"
          description="Ask anything about waste disposal."
          delay={450}
          isVisible={isVisible}
        />

      </div>

    </section>
  );
}

export default Features;
