import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Syringe, Edit2, Trash2 } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Loading from '../../components/Loading';
import axiosInstance from '../../api/axios';

const ImmunizationRecords = () => {
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    loadRecords();
  }, []);

  // ✅ FIXED — Correct API loader
  const loadRecords = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get('/immunization');

      // Backend format:
      // { success: true, data: { records: [...] } }
      const recordsArray = res.data?.data?.records || [];

      setRecords(recordsArray);
    } catch (err) {
      console.error("Error loading immunization records:", err);
      setRecords([]); // prevents map() crash
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      await axiosInstance.delete(`/immunization/${id}`);
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Error deleting record:", err);
    }
  };

  if (loading) return <Loading text="Loading records..." />;

  return (
    <DashboardLayout>
      <div className="space-y-6">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Immunization Records</h1>
          <p className="text-slate-400">Manage all patient immunization records</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl border border-cyan-500/30 p-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-xl flex items-center justify-center">
              <Syringe className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-1">{records.length} Records</h3>
              <p className="text-slate-400">Total immunizations administered</p>
            </div>
          </div>
        </motion.div>

        {/* No Records */}
        {records.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-12 bg-slate-800/50 rounded-xl border border-slate-700/50"
          >
            <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-100 mb-2">No records found</h3>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {records.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-slate-600 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Syringe className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-100">{record.vaccine_name}</h3>
                        <p className="text-sm text-slate-400">Patient: {record.patient_name}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400 mb-1">Administered Date</p>
                        <p className="text-slate-100 font-medium">
                          {new Date(record.date_given).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">Administered By</p>
                        <p className="text-slate-100 font-medium">{record.doctor_name}</p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">Clinic</p>
                        <p className="text-slate-100 font-medium">{record.clinic_name}</p>
                      </div>

                      {record.notes && (
                        <div className="md:col-span-3 mt-2 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                          <p className="text-xs text-slate-400 mb-1">Notes</p>
                          <p className="text-sm text-slate-300">{record.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex lg:flex-col gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-all">
                      <Edit2 className="w-4 h-4" />
                      <span className="text-sm font-medium">Edit</span>
                    </button>

                    <button
                      onClick={() => handleDelete(record.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="text-sm font-medium">Delete</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ImmunizationRecords;
