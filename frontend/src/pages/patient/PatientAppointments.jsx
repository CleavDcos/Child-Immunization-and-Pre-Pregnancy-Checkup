import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Loading from '../../components/Loading';
import axiosInstance from '../../api/axios';

const PatientAppointments = () => {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/appointments');
      const data = res?.data?.data?.appointments || [];
      setAppointments(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;

    try {
      await axiosInstance.delete(`/appointments/${id}`);
      loadAppointments();
    } catch (err) {
      console.error(err);
      alert('Failed to delete appointment');
    }
  };

  const markCompleted = async (id) => {
    try {
      await axiosInstance.put(`/appointments/${id}/complete`);
      loadAppointments();
    } catch (err) {
      console.error(err);
      alert('Failed to mark appointment as completed');
    }
  };

  if (loading) return <Loading text="Loading appointments..." />;

  const filtered =
    filter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === filter);

  const statusConfig = {
    pending: {
      icon: Clock,
      bgClass: 'bg-amber-500/10',
      textClass: 'text-amber-400',
      borderClass: 'border-amber-500/20',
    },
    approved: {
      icon: CheckCircle,
      bgClass: 'bg-emerald-500/10',
      textClass: 'text-emerald-400',
      borderClass: 'border-emerald-500/20',
    },
    rejected: {
      icon: XCircle,
      bgClass: 'bg-red-500/10',
      textClass: 'text-red-400',
      borderClass: 'border-red-500/20',
    },
    completed: {
      icon: CheckCircle,
      bgClass: 'bg-cyan-500/10',
      textClass: 'text-cyan-400',
      borderClass: 'border-cyan-500/20',
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">My Appointments</h1>
          <p className="text-slate-400">Manage your appointments</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2"
        >
          {['all', 'pending', 'approved', 'completed', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${
                filter === status
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:text-slate-200'
              }`}
            >
              {status} (
              {appointments.filter((a) => (status === 'all' ? true : a.status === status)).length}
              )
            </button>
          ))}
        </motion.div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="text-red-400 w-5 h-5" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Appointment List */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-slate-800/50 rounded-xl border border-slate-700/50"
          >
            <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-100">No appointments found</h3>
            <p className="text-slate-400">Try changing filters.</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filtered.map((apt, index) => {
              const cfg = statusConfig[apt.status];
              const StatusIcon = cfg.icon;

              return (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-12 h-12 ${cfg.bgClass} rounded-lg flex items-center justify-center`}
                        >
                          <Calendar className={`w-6 h-6 ${cfg.textClass}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-100">
                            {apt.appointment_type === 'immunization'
                              ? 'Immunization'
                              : 'Pre-Pregnancy Checkup'}
                          </h3>

                          <div
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium capitalize ${cfg.bgClass} ${cfg.textClass} ${cfg.borderClass}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {apt.status}
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-slate-400">Clinic</p>
                          <p className="text-slate-100 font-medium">{apt.clinic_name}</p>
                        </div>

                        <div>
                          <p className="text-slate-400">Date & Time</p>
                          <p className="text-slate-100 font-medium">
                            {new Date(apt.appointment_date).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3">
                      {/* Cancel (pending only) */}
                      {apt.status === 'pending' && (
                        <button
                          onClick={() => handleDelete(apt.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                          Cancel
                        </button>
                      )}

                      {/* Mark Completed (approved only) */}
                      {apt.status === 'approved' && (
                        <button
                          onClick={() => markCompleted(apt.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg hover:bg-cyan-500/20"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default PatientAppointments;
