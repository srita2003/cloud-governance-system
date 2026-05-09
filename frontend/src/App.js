import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Requests from "./pages/Requests";
import RequestForm from "./pages/RequestForm";
import AdminPanel from "./pages/AdminPanel";

// ✅ NEW REPORT PAGE
import Reports from "./pages/Reports";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProtectedRoute({ auth, children }) {
  return auth ? children : <Navigate to="/login" />;
}

export default function App() {

  const [auth, setAuth] = useState(
    localStorage.getItem("auth") === "true"
  );

  return (
    <BrowserRouter>

      <ToastContainer />

      {/* SIDEBAR */}
      {auth && <Sidebar />}

      {/* MAIN CONTENT */}
      <div className={auth ? "ml-64 p-6 bg-slate-100 min-h-screen" : ""}>

        <Routes>

          {/* LOGIN */}
          <Route
            path="/login"
            element={<Login setAuth={setAuth} />}
          />

          {/* DASHBOARD */}
          <Route
            path="/"
            element={
              <ProtectedRoute auth={auth}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* REQUESTS */}
          <Route
            path="/requests"
            element={
              <ProtectedRoute auth={auth}>
                <Requests />
              </ProtectedRoute>
            }
          />

          {/* CREATE REQUEST */}
          <Route
            path="/create"
            element={
              <ProtectedRoute auth={auth}>
                <RequestForm />
              </ProtectedRoute>
            }
          />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute auth={auth}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          {/* ✅ REPORTS PAGE */}
          <Route
            path="/reports"
            element={
              <ProtectedRoute auth={auth}>
                <Reports />
              </ProtectedRoute>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}