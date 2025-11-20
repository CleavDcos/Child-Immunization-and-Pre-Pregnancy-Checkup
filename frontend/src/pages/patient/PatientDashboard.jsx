import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, FileText, Clock, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Loading from '../../components/Loading';
import axiosInstance from '../../api/axios';

const PatientDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Get user from localStorage
      const storedUser = JSON.parse(localStorage.getItem('user'));
      setUser(storedUser);

      // Fetch patient appointments from backend
      const res = await axiosInstance.get('/appointments');
      const fetchedAppointments = res.data?.data?.appointments || [];

      setAppointments(fetchedAppointments);
      setLoading(false);
    } catch (error) {
      console.error('Dashboard load error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading text="Loading dashboard..." />;
  }

  // Upcoming + stats
  const upcomingAppointments = appointments.filter(
    (apt) =>
      apt.status !== 'completed' &&
      new Date(apt.appointment_date) > new Date()
  );

  const completedCount = appointments.filter((apt) => apt.status === 'completed').length;
  const pendingCount = appointments.filter((apt) => apt.status === 'pending').length;

  const stats = [
    {
      label: 'Upcoming Appointments',
      value: upcomingAppointments.length,
      icon: Calendar,
      color: 'cyan'
    },
    {
      label: 'Completed Checkups',
      value: completedCount,
      icon: CheckCircle,
      color: 'emerald'
    },
    {
      label: 'Pending Approvals',
      value: pendingCount,
      icon: Clock,
      color: 'amber'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-slate-400">Here's your health management overview</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              cyan: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30',
              emerald: 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30',
              amber: 'from-amber-500/20 to-amber-600/20 border-amber-500/30'
            };
            const iconColors = {
              cyan: 'text-cyan-400',
              emerald: 'text-emerald-400',
              amber: 'text-amber-400'
            };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${colorClasses[stat.color]} backdrop-blur-sm rounded-xl border p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-100">{stat.value}</p>
                  </div>
                  <Icon className={`w-12 h-12 ${iconColors[stat.color]}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Upcoming Appointments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-100">Upcoming Appointments</h2>
            <Link
              to="/patient/appointments"
              className="text-cyan-400 hover:text-cyan-300 text-sm font-medium"
            >
              View All
            </Link>
          </div>

          {upcomingAppointments.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 mb-4">No upcoming appointments</p>
              <Link
                to="/patient/book-appointment"
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                Book Appointment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.slice(0, 3).map((appointment) => {
                const statusColors = {
                  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  rejected: 'bg-red-500/10 text-red-400 border-red-500/20'
                };

                return (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-100 mb-1 capitalize">
                          {appointment.appointment_type.replace('_', ' ')}
                        </h3>
                        <p className="text-sm text-slate-400">{appointment.clinic_name}</p>
                        <p className="text-sm text-slate-400">
                          {new Date(appointment.appointment_date).toLocaleString('en-US', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full border text-xs font-medium capitalize ${
                        statusColors[appointment.status]
                      }`}
                    >
                      {appointment.status}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Link
            to="/patient/book-appointment"
            className="group p-6 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 backdrop-blur-sm rounded-xl border border-cyan-500/30 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
          >
            <Calendar className="w-8 h-8 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-slate-100 mb-2">Book New Appointment</h3>
            <p className="text-sm text-slate-400">Schedule your next checkup or vaccination</p>
          </Link>

          <Link
            to="/patient/records"
            className="group p-6 bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 backdrop-blur-sm rounded-xl border border-emerald-500/30 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/20 transition-all"
          >
            <FileText className="w-8 h-8 text-emerald-400 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-slate-100 mb-2">View Health Records</h3>
            <p className="text-sm text-slate-400">Access your immunization history</p>
          </Link>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
