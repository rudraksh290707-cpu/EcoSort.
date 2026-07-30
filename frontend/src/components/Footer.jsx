import { FaEnvelope, FaMapMarkerAlt, FaGlobe, FaMobileAlt, FaLeaf, FaRecycle } from "react-icons/fa";
import useScrollReveal from "../hooks/useScrollReveal";

function Footer() {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <footer ref={ref} className="bg-black text-white py-12 px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-10 transition-all duration-600 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="text-2xl font-bold mb-2">Official Resources & Support</h2>
          <p className="text-gray-400">Government initiatives for a cleaner India</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* CPCB Section */}
          <div
            className={`p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 hover:border-green-500/30 transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: isVisible ? "0ms" : "100ms", transitionDuration: "600ms" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <FaRecycle className="text-green-400 text-lg" />
              </div>
              <h3 className="text-lg font-bold text-green-400">Central Pollution Control Board (CPCB)</h3>
            </div>

            <p className="text-gray-300 text-sm mb-5">
              E-waste management, environmental complaints, and recycling information.
            </p>

            <div className="space-y-3">
              <a
                href="https://eprewaste.cpcb.gov.in/#/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-green-400 transition-colors"
              >
                <FaGlobe className="text-green-500 shrink-0" />
                <span>CPCB E-Waste Management Portal</span>
              </a>

              <a
                href="mailto:ewaste2@cpcb.gov.in"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-green-400 transition-colors"
              >
                <FaEnvelope className="text-green-500 shrink-0" />
                <span>ewaste2@cpcb.gov.in</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-green-500 shrink-0" />
                <span>Parivesh Bhawan, East Arjun Nagar, Delhi – 110032</span>
              </div>
            </div>
          </div>

          {/* Swachhata Section */}
          <div
            className={`p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 hover:border-green-500/30 transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: isVisible ? "0ms" : "250ms", transitionDuration: "600ms" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <FaLeaf className="text-green-400 text-lg" />
              </div>
              <h3 className="text-lg font-bold text-green-400">Swachhata App / Swachh Bharat Mission</h3>
            </div>

            <p className="text-gray-300 text-sm mb-5">
              Citizens can report cleanliness and waste management issues directly to local authorities.
            </p>

            <div className="space-y-3">
              <a
                href="https://swachhbharatmission.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-green-400 transition-colors"
              >
                <FaGlobe className="text-green-500 shrink-0" />
                <span>Swachh Bharat Mission Portal</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <FaMobileAlt className="text-green-500 shrink-0" />
                <span>Download the Swachhata App on Android / iOS</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`mt-10 pt-6 border-t border-white/10 text-center text-gray-500 text-sm transition-all duration-600 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <p>&copy; {new Date().getFullYear()} EcoSort AI — Built for a Cleaner Tomorrow. GSOC 2.0 Hackathon.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
