function FeatureCard({ icon, title, description, delay = 0, isVisible = true }) {
  return (
    <div
      className={`bg-white rounded-3xl shadow-lg p-8 text-center hover:scale-105 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: isVisible ? "0ms" : `${delay}ms`, transitionDuration: "600ms" }}
    >

      <div className="text-5xl text-green-600 flex justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="font-bold text-xl">
        {title}
      </h3>

      <p className="text-gray-600 mt-3">
        {description}
      </p>

    </div>
  );
}

export default FeatureCard;
