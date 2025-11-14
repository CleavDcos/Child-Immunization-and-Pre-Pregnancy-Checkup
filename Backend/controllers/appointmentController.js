const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Clinic = require('../models/Clinic');

// Create a new appointment (Patient only)
const createAppointment = async (req, res) => {
    try {
        const { clinic_id, appointment_date, appointment_type, doctor_id } = req.body;
        const patient_id = req.user.id;

        // Validation
        if (!clinic_id || !appointment_date || !appointment_type) {
            return res.status(400).json({
                success: false,
                message: 'Please provide clinic_id, appointment_date, and appointment_type'
            });
        }

        if (!['immunization', 'pre_pregnancy'].includes(appointment_type)) {
            return res.status(400).json({
                success: false,
                message: 'appointment_type must be either "immunization" or "pre_pregnancy"'
            });
        }

        // Verify clinic exists
        const clinic = await Clinic.findById(clinic_id);
        if (!clinic) {
            return res.status(404).json({
                success: false,
                message: 'Clinic not found'
            });
        }

        // If doctor_id provided, verify doctor exists
        if (doctor_id) {
            const doctor = await User.findById(doctor_id);
            if (!doctor || doctor.role !== 'doctor') {
                return res.status(404).json({
                    success: false,
                    message: 'Doctor not found'
                });
            }
        }

        // Create appointment
        const appointmentId = await Appointment.create({
            patient_id,
            doctor_id: doctor_id || null,
            clinic_id,
            appointment_date,
            appointment_type
        });

        const appointment = await Appointment.findById(appointmentId);

        res.status(201).json({
            success: true,
            message: 'Appointment created successfully',
            data: { appointment }
        });
    } catch (error) {
        console.error('Create appointment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all appointments (with filters)
const getAllAppointments = async (req, res) => {
    try {
        let appointments;

        if (req.user.role === 'patient') {
            appointments = await Appointment.findByPatientId(req.user.id);
        } else if (req.user.role === 'doctor') {
            appointments = await Appointment.findByDoctorId(req.user.id);
        } else {
            appointments = await Appointment.findAll();
        }

        res.json({
            success: true,
            data: { appointments }
        });
    } catch (error) {
        console.error('Get appointments error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get appointment by ID
const getAppointmentById = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        // Check access: patient can only see their own, doctor can see their assigned ones
        if (req.user.role === 'patient' && appointment.patient_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        if (req.user.role === 'doctor' && appointment.doctor_id !== req.user.id && appointment.status === 'pending') {
            // Doctors can see pending appointments at their clinic
            // Additional check can be added here
        }

        res.json({
            success: true,
            data: { appointment }
        });
    } catch (error) {
        console.error('Get appointment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update appointment status (Doctor only)
const updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, doctor_id } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Please provide status'
            });
        }

        if (!['pending', 'approved', 'rejected', 'completed'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const appointment = await Appointment.findById(id);
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        // If approving, assign doctor if not already assigned
        const assignedDoctorId = doctor_id || req.user.id;
        
        const updated = await Appointment.updateStatus(id, status, assignedDoctorId);
        if (!updated) {
            return res.status(400).json({
                success: false,
                message: 'Failed to update appointment'
            });
        }

        const updatedAppointment = await Appointment.findById(id);

        res.json({
            success: true,
            message: 'Appointment status updated successfully',
            data: { appointment: updatedAppointment }
        });
    } catch (error) {
        console.error('Update appointment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update appointment (Patient can update their own pending appointments)
const updateAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const { appointment_date, appointment_type } = req.body;

        const appointment = await Appointment.findById(id);
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        // Patients can only update their own pending appointments
        if (req.user.role === 'patient') {
            if (appointment.patient_id !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied'
                });
            }
            if (appointment.status !== 'pending') {
                return res.status(400).json({
                    success: false,
                    message: 'Can only update pending appointments'
                });
            }
        }

        const updateData = {
            appointment_date: appointment_date || appointment.appointment_date,
            appointment_type: appointment_type || appointment.appointment_type,
            status: appointment.status
        };

        const updated = await Appointment.update(id, updateData);
        if (!updated) {
            return res.status(400).json({
                success: false,
                message: 'Failed to update appointment'
            });
        }

        const updatedAppointment = await Appointment.findById(id);

        res.json({
            success: true,
            message: 'Appointment updated successfully',
            data: { appointment: updatedAppointment }
        });
    } catch (error) {
        console.error('Update appointment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete appointment
const deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        // Patients can only delete their own pending appointments
        if (req.user.role === 'patient') {
            if (appointment.patient_id !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied'
                });
            }
            if (appointment.status !== 'pending') {
                return res.status(400).json({
                    success: false,
                    message: 'Can only delete pending appointments'
                });
            }
        }

        const deleted = await Appointment.delete(id);
        if (!deleted) {
            return res.status(400).json({
                success: false,
                message: 'Failed to delete appointment'
            });
        }

        res.json({
            success: true,
            message: 'Appointment deleted successfully'
        });
    } catch (error) {
        console.error('Delete appointment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = {
    createAppointment,
    getAllAppointments,
    getAppointmentById,
    updateAppointmentStatus,
    updateAppointment,
    deleteAppointment
};

