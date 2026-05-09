import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-white bg-blue-600 px-4 py-2 rounded"
      : "text-gray-700 hover:bg-gray-200 px-4 py-2 rounded";

  return (
    <div className="w-full bg-white shadow flex justify-between items-center px-6 py-3">

      <div className="flex gap-4 items-center">
        <h1 className="font-bold text-blue-600 text-lg">
          Cloud Governance
        </h1>

        <NavLink to="/" className={linkStyle}>Dashboard</NavLink>
        <NavLink to="/requests" className={linkStyle}>Requests</NavLink>
        <NavLink to="/create" className={linkStyle}>Create</NavLink>
        <NavLink to="/admin" className={linkStyle}>Admin</NavLink>
      </div>

      <div className="flex gap-3 items-center">

        {user && (
          <span className="text-sm text-gray-600">
            👤 {user.name} ({user.role})
          </span>
        )}

        {user && (
          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        )}

      </div>

    </div>
  );
}