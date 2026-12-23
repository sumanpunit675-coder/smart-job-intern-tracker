
import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-200"
    }`;

  return (
    <aside className="w-60 min-h-[calc(100vh-64px)] bg-white p-4 shadow-sm">
      <h2 className="text-xs font-semibold text-slate-400 uppercase mb-4">
        Menu
      </h2>

      <div className="space-y-2">
        <NavLink to="/dashboard" className={linkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/applications" className={linkStyle}>
          Applications
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
