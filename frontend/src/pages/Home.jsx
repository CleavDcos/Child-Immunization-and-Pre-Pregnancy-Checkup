import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Calendar,
  FileText,
  Activity,
} from "lucide-react";
import Navbar from "../components/Navbar";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Health Records",
      description:
        "Keep all immunization records safe, encrypted, and accessible in one place.",
    },
    {
      icon: Calendar,
      title: "Easy Appointment Booking",
      description:
        "Schedule checkups and vaccinations with a simple, fast interface.",
    },
    {
      icon: FileText,
      title: "Complete History Tracking",
      description:
        "Track vaccination schedules and pre-pregnancy health assessments easily.",
    },
    {
      icon: Activity,
      title: "Real-time Updates",
      description:
        "Get instant notifications about approvals, reminders, and health updates.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

    {/* HERO SECTION */}
<section className="relative flex flex-col items-center justify-center text-center pt-32 pb-24 px-6 overflow-hidden">

{/* Background gradients (now NOT blocking clicks) */}
<div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent blur-3xl opacity-40 pointer-events-none" />
<div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl opacity-30 pointer-events-none" />
<div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl opacity-30 pointer-events-none" />




        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg"
        >
          Modern Healthcare
          <br />
          <span className="text-cyan-400">Made Simple</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-4 text-lg md:text-xl text-slate-300 max-w-2xl"
        >
          Manage immunization records, pre-pregnancy checkups, and appointments
          with a clean and efficient digital system.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex gap-4 mt-10"
        >
          <Link
            to="/register"
            className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/login"
            className="px-8 py-4 rounded-xl border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          >
            Sign In
          </Link>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-white mb-14"
        >
          Why Choose Our System?
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 rounded-xl bg-slate-800/40 border border-slate-700/40 backdrop-blur-xl hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-cyan-400" />
                </div>

                <h3 className="text-lg text-white font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 py-10 mt-12">
        <div className="text-center text-slate-500">
          © {new Date().getFullYear()} MediCare System — All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
