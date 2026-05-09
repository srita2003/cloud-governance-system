import { useAuth } from "../context/AuthContext";
import Login from "../pages/Login";

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) return <Login />;

  // if role required (Admin-only pages)
  if (role && user.role !== role) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-500">
          Access Denied
        </h1>
        <p>You are not authorized to view this page.</p>
      </div>
    );
  }

  return children;
}