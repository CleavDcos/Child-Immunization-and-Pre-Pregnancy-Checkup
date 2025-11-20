import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../api/axios";
import { Mail, Lock, AlertCircle } from "lucide-react";

/* -----------------------------
   LEFT PANEL — LOGIN
------------------------------ */
const AuthLeftPanelLogin = () => {
  return (
    <div className="hidden lg:flex flex-col justify-between bg-slate-800/40 backdrop-blur-xl border-r border-slate-700/50 p-10 relative">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/images/isaac-quesada-DMcNqigMn1c-unsplash.jpg"
          alt="Healthcare"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>

      {/* TEXT CONTENT */}
      <div className="relative z-10 mt-10">
        <h2 className="text-4xl font-bold text-white mb-4">
          Better Care Starts Here
        </h2>
        <p className="text-slate-300 text-lg max-w-md">
          Manage your immunizations, appointments and health history in one
          secure place.
        </p>
      </div>

      {/* TESTIMONIAL */}
      <div className="relative z-10 bg-slate-900/40 border border-slate-700 p-6 rounded-xl mt-auto mb-4 shadow-lg">
        <p className="text-slate-300 italic">
          “Scheduling vaccinations for my child became so simple!”
        </p>
        <p className="text-slate-400 mt-2 text-sm">— Mia, Parent</p>
      </div>
    </div>
  );
};

/* -----------------------------
   LOGIN FORM
------------------------------ */
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("/auth/login", formData);
      const { token, user } = res.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));

      navigate(user.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Invalid login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-900">

      {/* LEFT PANEL */}
      <AuthLeftPanelLogin />

      {/* RIGHT LOGIN PANEL */}
      <div className="flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-slate-800/40 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/50 shadow-xl"
        >
          <div className="text-center mb-6">
            <img src="/logo.svg" className="h-16 mx-auto mb-3" />
            <h1 className="text-3xl font-bold text-slate-100">Welcome Back</h1>
          </div>

          {/* ERROR BOX */}
          {error && (
            <div className="flex items-center p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded mb-4">
              <AlertCircle className="w-5 h-5 mr-2" />
              {error}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* EMAIL */}
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                <input
                  type="email"
                  name="email"
                  required
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email"
                  className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                             text-cyan-200 placeholder-slate-500
                             focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                <input
                  type="password"
                  name="password"
                  required
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter password"
                  className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                             text-cyan-200 placeholder-slate-500
                             focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 
                         text-slate-900 font-bold shadow-lg hover:shadow-cyan-500/20 
                         transition-all"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-center text-slate-400 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300">
              Register
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
