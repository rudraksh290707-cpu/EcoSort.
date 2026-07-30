import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        px-8
        py-5
        flex
        items-center
        justify-between
      "
    >

      <div className="flex items-center justify-center bg-black/40 backdrop-blur-xl border border-white/20 rounded-full px-8 py-3 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">
          🌱 EcoSort AI
        </h1>
      </div>

      <div
        className="
          flex
          items-center
          gap-8

      bg-black/70
      text-white
      backdrop-blur-xl

      border
      border-white/20

      rounded-full

      px-8
      py-4

      shadow-2xl
    "
      >


        <Link to="/" className="px-4 py-2 rounded-full hover:bg-white/15 hover:text-[#4ade80] transition-all duration-300">
          Home
        </Link>


        <Link to="/dashboard" className="px-4 py-2 rounded-full hover:bg-white/15 hover:text-[#4ade80] transition-all duration-300">
          Dashboard
        </Link>
        <Link to="/classifier" className="px-4 py-2 rounded-full hover:bg-white/15 hover:text-[#4ade80] transition-all duration-300">
          AI Classifier
        </Link>
        <Link
          to="/map"
          className="px-4 py-2 rounded-full hover:bg-white/15 hover:text-[#4ade80] transition-all duration-300"
        >
          Smart Maps
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
