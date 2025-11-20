import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Syringe,
  Plus,
  Edit2,
  Trash2,
  X,
  CheckCircle,
  XCircle,
} from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import Loading from "../../components/Loading";
import api from "../../api/axios";

const ManageVaccines = () => {
  const [loading, setLoading] = useState(true);
  const [vaccines, setVaccines] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    recommended_age: "",
    doses_required: 1,
    manufacturer: "",
    available: true,
  });

  useEffect(() => {
    loadVaccines();
  }, []);

  const loadVaccines = async () => {
    try {
      setLoading(true);
      const res = await api.get("/vaccines");

      // FIX – support backend response format
      const list = res.data?.data?.vaccines || [];

      setVaccines(list);
    } catch (err) {
      console.error("Error loading vaccines:", err);
      setVaccines([]); // safe fallback
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/vaccines/${editingId}`, formData);
      } else {
        await api.post("/vaccines", formData);
      }

      await loadVaccines();
      setShowForm(false);
      setEditingId(null);
      setFormData({
        name: "",
        description: "",
        recommended_age: "",
        doses_required: 1,
        manufacturer: "",
        available: true,
      });
    } catch (err) {
      console.error("Error saving vaccine:", err);
    }
  };

  const handleEdit = (vaccine) => {
    setEditingId(vaccine.id);
    setFormData(vaccine);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vaccine?")) return;

    try {
      await api.delete(`/vaccines/${id}`);
      setVaccines(vaccines.filter((v) => v.id !== id));
    } catch (err) {
      console.error("Error deleting vaccine:", err);
    }
  };

  const toggleAvailability = async (id, current) => {
    try {
      await api.put(`/vaccines/${id}`, { available: !current });
      await loadVaccines();
    } catch (err) {
      console.error("Error toggling availability:", err);
    }
  };

  if (loading) {
    return <Loading text="Loading vaccines..." />;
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
              Manage Vaccines
            </h1>
            <p className="text-slate-400">
              Update vaccine information & availability
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({
                name: "",
                description: "",
                recommended_age: "",
                doses_required: 1,
                manufacturer: "",
                available: true,
              });
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg"
          >
            {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            <span>{showForm ? "Cancel" : "Add Vaccine"}</span>
          </button>
        </motion.div>

        {/* FORM */}
        {showForm && (
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">
              {editingId ? "Edit Vaccine" : "Add New Vaccine"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Fields */}
              <input
                type="text"
                placeholder="Vaccine Name"
                value={formData.name}
                required
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                required
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
              />

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Recommended Age"
                  value={formData.recommended_age}
                  required
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      recommended_age: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />

                <input
                  type="number"
                  placeholder="Doses Required"
                  min="1"
                  value={formData.doses_required}
                  required
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      doses_required: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />

                <input
                  type="text"
                  placeholder="Manufacturer"
                  value={formData.manufacturer}
                  required
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manufacturer: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100"
                />
              </div>

              {/* Availability */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) =>
                    setFormData({ ...formData, available: e.target.checked })
                  }
                />
                <span className="text-slate-300">Available</span>
              </label>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg"
              >
                {editingId ? "Update Vaccine" : "Add Vaccine"}
              </button>
            </form>
          </div>
        )}

        {/* VACCINE LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {vaccines.map((vaccine, index) => (
            <motion.div
              key={vaccine.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 ${
                      vaccine.available ? "bg-emerald-500/20" : "bg-slate-700"
                    } rounded-lg flex items-center justify-center`}
                  >
                    <Syringe
                      className={`w-6 h-6 ${
                        vaccine.available ? "text-emerald-400" : "text-slate-500"
                      }`}
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {vaccine.name}
                    </h3>
                    <button
                      onClick={() =>
                        toggleAvailability(vaccine.id, vaccine.available)
                      }
                      className="text-xs px-2 py-1 border rounded-lg text-slate-300"
                    >
                      {vaccine.available ? "Set Unavailable" : "Set Available"}
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 mb-3">{vaccine.description}</p>

              <div className="grid grid-cols-3 gap-3 text-sm">
                <p className="text-slate-400">Age: {vaccine.recommended_age}</p>
                <p className="text-slate-400">Doses: {vaccine.doses_required}</p>
                <p className="text-slate-400">
                  Manufacturer: {vaccine.manufacturer}
                </p>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleEdit(vaccine)}
                  className="flex-1 px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg"
                >
                  <Edit2 className="w-4 h-4 inline" /> Edit
                </button>

                <button
                  onClick={() => handleDelete(vaccine.id)}
                  className="flex-1 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg"
                >
                  <Trash2 className="w-4 h-4 inline" /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManageVaccines;
