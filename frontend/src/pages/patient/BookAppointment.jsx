import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Syringe, AlertCircle, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Loading from '../../components/Loading';
import api from '../../api/axios';

const BookAppointment = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [clinics, setClinics] = useState([]);
  const [vaccines, setVaccines] = useState([]);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    clinic_id: '',
    appointment_date: '',
    appointment_time: '',
    appointment_type: 'immunization',
    vaccine_id: ''
  });

  // Load clinics + vaccines
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [cRes, vRes] = await Promise.all([
          api.get('/clinics'),
          api.get('/vaccines')
        ]);

        setClinics(cRes.data?.data?.clinics || []);
        setVaccines(vRes.data?.data?.vaccines || []);

      } catch (err) {
        console.error("LOAD ERROR --->", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    setError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!formData.clinic_id || !formData.appointment_date || !formData.appointment_time) {
      setError("Please fill all required fields");
      setSubmitting(false);
      return;
    }

    if (formData.appointment_type === "immunization" && !formData.vaccine_id) {
      setError("Please select a vaccine");
      setSubmitting(false);
      return;
    }

    const appointment_datetime =
      `${formData.appointment_date}T${formData.appointment_time}:00`;

    try {
      await api.post('/appointments', {
        clinic_id: formData.clinic_id,
        appointment_date: appointment_datetime,
        appointment_type: formData.appointment_type,
        vaccine_id: formData.vaccine_id
      });

      setSuccess(true);
      setTimeout(() => navigate('/patient/appointments'), 1500);

    } catch (err) {
      console.error("BOOK ERR:", err);
      setError(err.response?.data?.message || "Failed to book appointment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading text="Loading..." />;

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-100 mb-2">Book Appointment</h1>
        <p className="text-slate-400 mb-8">Schedule checkup or immunization</p>

        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-8">

          {success && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg mb-6 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400">Appointment booked!</span>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg mb-6 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-400">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Appointment Type */}
            <div>
              <label className="block text-slate-300 mb-2">Appointment Type *</label>
              <select
                name="appointment_type"
                value={formData.appointment_type}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-600 px-4 py-3 rounded-lg text-slate-100"
              >
                <option value="immunization">Immunization</option>
                <option value="pre_pregnancy">Pre-Pregnancy Checkup</option>
              </select>
            </div>

            {/* Vaccine Selection (ONLY if immunization) */}
            {formData.appointment_type === "immunization" && (
              <div>
                <label className="block text-slate-300 mb-2">Select Vaccine *</label>
                <div className="relative">
                  <Syringe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <select
                    name="vaccine_id"
                    value={formData.vaccine_id}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                  >
                    <option value="">Choose Vaccine</option>
                    {vaccines.map(v => (
                      <option key={v.id} value={v.id}>{v.name} — Dose {v.dose_number}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Clinic */}
            <div>
              <label className="block text-slate-300 mb-2">Select Clinic *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select
                  name="clinic_id"
                  value={formData.clinic_id}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                >
                  <option value="">Choose a clinic</option>
                  {clinics.map(c => (
                    <option key={c.id} value={c.id}>{c.name} — {c.address}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-300 mb-2">Date *</label>
                <input
                  type="date"
                  name="appointment_date"
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.appointment_date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-2">Time *</label>
                <input
                  type="time"
                  name="appointment_time"
                  value={formData.appointment_time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg text-white font-semibold"
            >
              {submitting ? "Booking…" : "Book Appointment"}
            </button>

          </form>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default BookAppointment;
