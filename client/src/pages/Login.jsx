// src/pages/Login.jsx
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaGoogle, FaTwitter } from "react-icons/fa";
import { FiMail, FiLock } from "react-icons/fi";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login(form.email, form.password);
      
      if (result.success) {
        console.log("✅ Login successful:", result.user);
        navigate("/profile"); // or redirect to homepage
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.error("❌ Login failed:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-[#fff5f5] to-[#fdf1f1]">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-red-600 rounded-full p-3">
            <span className="text-white text-2xl font-bold">❤</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-1">Welcome Back</h2>
        <p className="text-gray-600 mb-6">Sign in to continue your journey</p>

        <form onSubmit={handleSubmit} className="text-left space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="flex items-center border rounded px-3 py-2">
              <FiMail className="text-gray-400 mr-2" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className="w-full outline-none"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="flex items-center border rounded px-3 py-2">
              <FiLock className="text-gray-400 mr-2" />
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                className="w-full outline-none"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex justify-between items-center text-sm text-gray-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>
            <span className="text-red-600 cursor-pointer">Forgot password?</span>
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 text-white w-full py-2 rounded hover:bg-red-700 transition duration-200 disabled:bg-red-400 disabled:cursor-not-allowed"
          >
            {loading ? "Signing In..." : "Sign In →"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-4">
          <hr className="flex-grow border-gray-300" />
          <span className="text-gray-500 text-sm">Or continue with</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <div className="flex gap-4 justify-center">
          <button className="flex items-center gap-2 border rounded px-4 py-2 hover:bg-gray-100">
            <FaGoogle className="text-gray-600" /> Google
          </button>
          <button className="flex items-center gap-2 border rounded px-4 py-2 hover:bg-gray-100">
            <FaTwitter className="text-gray-600" /> Twitter
          </button>
        </div>

        <p className="mt-6 text-sm text-gray-600">
          Don't have an account?{" "}
          <span
            className="text-red-600 font-medium cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Sign up here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
