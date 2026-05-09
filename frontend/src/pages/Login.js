
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login({ setAuth }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (!username || !password) {
      toast.error("Enter credentials");
      return;
    }

    // demo auth
    if (username === "admin" && password === "admin123") {

      localStorage.setItem("auth", "true");
      localStorage.setItem("role", "admin");

      setAuth(true);

      toast.success("Login successful 🚀");

      // ✅ AUTO REDIRECT
      navigate("/");

    } 
    else if (username === "user" && password === "user123") {

      localStorage.setItem("auth", "true");
      localStorage.setItem("role", "user");

      setAuth(true);

      toast.success("Welcome 👋");

      // ✅ AUTO REDIRECT
      navigate("/");

    } 
    else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-8 rounded-xl shadow-xl w-96">

        <h1 className="text-xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-4 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}