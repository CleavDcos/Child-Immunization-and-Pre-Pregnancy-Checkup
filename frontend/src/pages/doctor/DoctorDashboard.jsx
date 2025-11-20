import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axiosInstance from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import { Calendar, Clock, CheckCircle } from "lucide-react";

const DoctorDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get("/appointments");

      const appts =
        res.data?.data?.appointments ||
        res.data?.appointments ||
        [];

      setAppointments(Array.isArray(appts) ? appts : []);
    } catch (err) {
      console.error("DASHBOARD APPOINTMENT ERROR:", err);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const pending = appointments.filter(a => a.status === "pending");
  const completed = appointments.filter(a => a.status === "completed");
  const upcoming = appointments.filter(
    a => new Date(a.appointment_date) > new Date() && a.status !== "completed"
  );

  const stats = [
    {
      label: "Pending Approvals",
      value: pending.length,
      icon: Clock,
      color: "amber"
    },
    {
      label: "Upcoming Appointments",
      value: upcoming.length,
      icon: Calendar,
      color: "cyan"
    },
    {
      label: "Completed Appointments",
      value: completed.length,
      icon: CheckCircle,
      color: "emerald"
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-100">Doctor Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-slate-800/50 border border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-100">
                      {stat.value}
                    </p>
                  </div>
                  <Icon className="w-10 h-10 text-cyan-400" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
