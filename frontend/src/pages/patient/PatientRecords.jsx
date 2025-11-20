import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Syringe, Calendar, User } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Loading from '../../components/Loading';
import axiosInstance from '../../api/axios';

const PatientRecords = () => {
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/immunization'); // Patient auto-filter
      setRecords(res.data.data.records || []);
    } catch (err) {
      console.error('Error fetching records:', err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading text="Loading records..." />;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Immunization Records</h1>
          <p className="text-slate-400">Complete history of your vaccinations</p>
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
              <h3 className="text-2xl font-bold text-slate-100 mb-1">
                {records.length} {records.length === 1 ? 'Vaccine' : 'Vaccines'}
              </h3>
              <p className="text-slate-400">Total immunizations administered</p>
            </div>
          </div>
        </motion.div>

        {records.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-12 bg-slate-800/50 rounded-xl border border-slate-700/50"
          >
            <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-100 mb-2">No records found</h3>
            <p className="text-slate-400">Your immunization history will appear here</p>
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
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Syringe className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-100">
                          {record.vaccine_name}
                        </h3>
                        <p className="text-sm text-slate-400">Dose {record.dose_number || 1}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400 mb-1 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Administered Date
                        </p>
                        <p className="text-slate-100 font-medium">
                          {new Date(record.date_given).toLocaleDateString('en-US', {
                            dateStyle: 'long'
                          })}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Administered By
                        </p>
                        <p className="text-slate-100 font-medium">
                          {record.doctor_name || 'Doctor'}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">Clinic</p>
                        <p className="text-slate-100 font-medium">{record.clinic_name}</p>
                      </div>

                      {record.next_dose_date && (
                        <div>
                          <p className="text-slate-400 mb-1">Next Dose</p>
                          <p className="text-cyan-400 font-medium">
                            {new Date(record.next_dose_date).toLocaleDateString('en-US', {
                              dateStyle: 'medium'
                            })}
                          </p>
                        </div>
                      )}
                    </div>

                    {record.notes && (
                      <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                        <p className="text-xs text-slate-400 mb-1">Notes</p>
                        <p className="text-sm text-slate-300">{record.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex md:flex-col gap-2">
                    {record.next_dose_date &&
                      new Date(record.next_dose_date) > new Date() && (
                        <div className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg text-xs font-medium text-center">
                          Next dose due
                        </div>
                      )}

                    <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-xs font-medium text-center">
                      Completed
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6"
        >
          <h3 className="text-sm font-semibold text-slate-100 mb-2">About Your Records</h3>
          <p className="text-sm text-slate-400">
            Your immunization records are securely stored and always available.
          </p>
        </motion.div>

      </div>
    </DashboardLayout>
  );
};

export default PatientRecords;
