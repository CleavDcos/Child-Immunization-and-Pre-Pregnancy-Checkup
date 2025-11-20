import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../api/axios";
import {
  Mail,
  Lock,
  User,
  Phone,
  Calendar,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import AuthLeftPanelRegister from "../components/AuthLeftPanelRegister";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    dateOfBirth: "",
    role: "patient",
    clinic_id: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone,
        clinic_id: formData.role === "doctor" ? formData.clinic_id : null,
      };

      await axios.post("/auth/register", payload);
      setSuccess(true);

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 grid grid-cols-1 lg:grid-cols-2">

      {/* LEFT IMAGE PANEL */}
      <AuthLeftPanelRegister />

      {/* RIGHT FORM */}
      <div className="flex items-center justify-center px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl bg-slate-800/40 backdrop-blur-xl p-10 rounded-2xl border border-slate-700/50 shadow-xl"
        >

          {/* HEADER */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-block">
              <img src="/logo.svg" className="h-16 mx-auto mb-4" />
            </Link>
            <h1 className="text-3xl font-bold text-slate-100">Create Account</h1>
            <p className="text-slate-400 mt-1">
              Join our healthcare management system
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="flex items-center space-x-2 p-3 mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="flex items-center space-x-2 p-3 mb-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">
                Registration successful! Redirecting...
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* ROLE SELECTION */}
            <div>
              <label className="block text-sm text-slate-300 mb-3">
                Register as:
              </label>

              <div className="grid grid-cols-2 gap-4">
                {["patient", "doctor"].map((role) => (
                  <label key={role} className="relative">
                    <input
                      type="radio"
                      name="role"
                      value={role}
                      checked={formData.role === role}
                      onChange={handleChange}
                      className="peer sr-only"
                    />

                    <div className="p-4 bg-slate-900 border-2 border-slate-700 rounded-lg 
                                    peer-checked:border-cyan-500 peer-checked:bg-cyan-500/10">
                      <p className="text-center text-slate-100 font-semibold capitalize">
                        {role}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* NAME + EMAIL */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Full Name */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter full name"
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* PHONE + DOB */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Phone */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter phone number"
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* PASSWORDS */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Password */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm text-slate-300 mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/60" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Re-enter password"
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 pl-10
                               text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 
                         text-slate-900 font-bold shadow-lg hover:shadow-cyan-500/20 transition-all"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300">
              Sign in
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
};

export default Register;
