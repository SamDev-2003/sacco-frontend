import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded mb-1 transition ${
      isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <div className="sidebar flex flex-col p-6 min-h-screen bg-gray-900">
      <h2 className="text-2xl font-bold mb-6 text-white">💼 SACCO</h2>
      <NavLink to="/" className={linkClass} end>
        Dashboard
      </NavLink>
      <NavLink to="/members" className={linkClass}>
        Members
      </NavLink>
      <NavLink to="/loans" className={linkClass}>
        Loans
      </NavLink>
      <NavLink to="/reports" className={linkClass}>
        Reports
      </NavLink>
    </div>
  );
}
