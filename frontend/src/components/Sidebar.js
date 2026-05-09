import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {

  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="fixed w-64 h-screen bg-slate-900 text-white p-6">

      <h1 className="text-xl font-bold mb-6">
        CloudGov
      </h1>

      <div className="flex flex-col gap-4">

        {/* DASHBOARD */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-semibold" : ""
          }
        >
          Cloud Governance Summary
        </NavLink>

        {/* REQUESTS */}
        <NavLink
          to="/requests"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-semibold" : ""
          }
        >
          Resource Request Lifecycle
        </NavLink>

        {/* CREATE REQUEST */}
        <NavLink
          to="/create"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-semibold" : ""
          }
        >
          Request Resource Provisioning
        </NavLink>

        {/* REPORTS */}
        <NavLink
          to="/reports"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-semibold" : ""
          }
        >
          Final Governance Report
        </NavLink>

        {/* ADMIN */}
        {role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              isActive ? "text-blue-400 font-semibold" : ""
            }
          >
            Admin Governance
          </NavLink>
        )}

      </div>

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="mt-10 bg-red-600 w-full py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>

    </div>
  );
}