import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  Phone,
  Clock,
  Plus,
  Edit2,
  Trash2,
  X,
} from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import Loading from "../../components/Loading";
import axiosInstance from "../../api/axios";

const ManageClinics = () => {
  const [loading, setLoading] = useState(true);
  const [clinics, setClinics] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    contact: "",
    hours: "",
  });

  useEffect(() => {
    loadClinics();
  }, []);

  // Load all clinics
  const loadClinics = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/clinics');
  
      // FIX
      const clinicsArray = res.data?.data?.clinics || [];
  
      setClinics(clinicsArray);
    } catch (err) {
      console.error(err);
      setClinics([]); // prevent map crash
    } finally {
      setLoading(false);
    }
  };
  

  // Add or update clinic
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axiosInstance.put(`/clinics/${editingId}`, formData);
      } else {
        await axiosInstance.post("/clinics", formData);
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({ name: "", address: "", contact: "", hours: "" });
      loadClinics();
    } catch (err) {
      console.error("Error saving clinic:", err);
    }
  };

  // Edit mode
  const handleEdit = (clinic) => {
    setFormData({
      name: clinic.name,
      address: clinic.address,
      contact: clinic.contact,
      hours: clinic.hours,
    });
    setEditingId(clinic.id);
    setShowForm(true);
  };

  // Delete clinic
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this clinic?")) return;

    try {
      await axiosInstance.delete(`/clinics/${id}`);
      loadClinics();
    } catch (err) {
      console.error("Error deleting clinic:", err);
    }
  };

  if (loading) {
    return <Loading text="Loading clinics..." />;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">
              Manage Clinics
            </h1>
            <p className="text-slate-400">Add and update clinic information</p>
          </div>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ name: "", address: "", contact: "", hours: "" });
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
          >
            {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            <span>{showForm ? "Cancel" : "Add Clinic"}</span>
          </button>
        </motion.div>

        {/* ADD/EDIT FORM */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6"
          >
            <h3 className="text-lg font-semibold text-slate-100 mb-4">
              {editingId ? "Edit Clinic" : "Add New Clinic"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Clinic Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.contact}
                    onChange={(e) =>
                      setFormData({ ...formData, contact: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Operating Hours *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.hours}
                    onChange={(e) =>
                      setFormData({ ...formData, hours: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/30"
              >
                {editingId ? "Update Clinic" : "Add Clinic"}
              </button>
            </form>
          </motion.div>
        )}

        {/* CLINICS LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {clinics.map((clinic, index) => (
            <motion.div
              key={clinic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-slate-600 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-100">
                    {clinic.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <p className="flex items-start gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 mt-0.5 text-slate-400" />
                  {clinic.address}
                </p>
                <p className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-4 h-4 text-slate-400" />
                  {clinic.contact}
                </p>
                <p className="flex items-center gap-2 text-slate-300">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {clinic.hours}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(clinic)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(clinic.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManageClinics;
