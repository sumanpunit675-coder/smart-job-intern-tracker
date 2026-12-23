
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-700">
        Smart Intern
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/dashboard" className="text-slate-600 hover:text-blue-600">
          Dashboard
        </Link>

        <Link to="/applications" className="text-slate-600 hover:text-blue-600">
          Applications
        </Link>

        <Link
          to="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
