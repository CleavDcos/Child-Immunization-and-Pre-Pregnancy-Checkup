import React, { useState, useEffect } from "react";
import axiosInstance from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Loading from "../../components/Loading";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  AlertCircle,
} from "lucide-react";

const DoctorAppointments = () => {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/appointments");
      const appts = res.data?.data?.appointments || [];
      setAppointments(appts);
    } catch (err) {
      console.error("LOAD APPOINTMENTS ERR:", err);
      setError("Failed to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axiosInstance.put(`/appointments/${id}/status`, { status });
      loadAppointments();
    } catch (err) {
      console.error("STATUS UPDATE ERR:", err);
      alert("Failed to update status");
    }
  };

  if (loading) return <Loading text="Loading Appointments..." />;

  const statusConfig = {
    pending: {
      icon: Clock,
      bg: "bg-amber-500/10",
      text: "text-amber-400",
      border: "border-amber-500/20",
    },
    approved: {
      icon: CheckCircle,
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/20",
    },
    rejected: {
      icon: XCircle,
      bg: "bg-red-500/10",
      text: "text-red-400",
      border: "border-red-500/20",
    },
    completed: {
      icon: CheckCircle,
      bg: "bg-cyan-500/10",
      text: "text-cyan-400",
      border: "border-cyan-500/20",
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-slate-100"
        >
          Manage Appointments
        </motion.h1>

        {/* Error Box */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="text-red-400" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* No Appointments */}
        {appointments.length === 0 ? (
          <div className="text-center py-16 bg-slate-800/50 rounded-xl border border-slate-700">
            <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-100">
              No appointments found
            </h3>
            <p className="text-slate-400">You're all caught up.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((apt, i) => {
              const cfg = statusConfig[apt.status];
              const StatusIcon = cfg.icon;

              return (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 rounded-xl bg-slate-800/50 border border-slate-700"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Info */}
                    <div>
                      <h2 className="text-lg font-bold text-slate-100">
                        {apt.patient_name}
                      </h2>
                      <p className="text-slate-400 text-sm">{apt.clinic_name}</p>
                      <p className="text-slate-300 mt-1 text-sm">
                        {new Date(apt.appointment_date).toLocaleString()}
                      </p>

                      <p className="text-cyan-400 text-xs mt-2 capitalize">
                        Type: {apt.appointment_type.replace("_", " ")}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <div
                      className={`px-3 py-1 rounded-md text-xs font-semibold capitalize flex items-center gap-1 ${cfg.bg} ${cfg.text} ${cfg.border}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {apt.status}
                    </div>
                  </div>

                  {/* Doctor Actions */}
                  {apt.status === "pending" && (
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => updateStatus(apt.id, "approved")}
                        className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg hover:bg-emerald-500/20 flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Approve
                      </button>

                      <button
                        onClick={() => updateStatus(apt.id, "rejected")}
                        className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DoctorAppointments;
