const ImmunizationRecord = require('../models/ImmunizationRecord');
const Vaccine = require('../models/Vaccine');
const User = require('../models/User');
const Clinic = require('../models/Clinic');

// Create a new immunization record (Doctor only)
const createRecord = async (req, res) => {
    try {
        const { patient_id, clinic_id, vaccine_id, date_given, notes } = req.body;
        const doctor_id = req.user.id;

        // Validation
        if (!patient_id || !clinic_id || !vaccine_id || !date_given) {
            return res.status(400).json({
                success: false,
                message: 'Please provide patient_id, clinic_id, vaccine_id, and date_given'
            });
        }

        // Verify patient exists
        const patient = await User.findById(patient_id);
        if (!patient || patient.role !== 'patient') {
            return res.status(404).json({
                success: false,
                message: 'Patient not found'
            });
        }

        // Verify vaccine exists
        const vaccine = await Vaccine.findById(vaccine_id);
        if (!vaccine) {
            return res.status(404).json({
                success: false,
                message: 'Vaccine not found'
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

        // Create record
        const recordId = await ImmunizationRecord.create({
            patient_id,
            doctor_id,
            clinic_id,
            vaccine_id,
            date_given,
            notes
        });

        const record = await ImmunizationRecord.findById(recordId);

        res.status(201).json({
            success: true,
            message: 'Immunization record created successfully',
            data: { record }
        });
    } catch (error) {
        console.error('Create record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all immunization records
const getAllRecords = async (req, res) => {
    try {
        let records;

        if (req.user.role === 'patient') {
            records = await ImmunizationRecord.findByPatientId(req.user.id);
        } else if (req.user.role === 'doctor') {
            records = await ImmunizationRecord.findByDoctorId(req.user.id);
        } else {
            records = await ImmunizationRecord.findAll();
        }

        res.json({
            success: true,
            data: { records }
        });
    } catch (error) {
        console.error('Get records error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get record by ID
const getRecordById = async (req, res) => {
    try {
        const { id } = req.params;
        const record = await ImmunizationRecord.findById(id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Record not found'
            });
        }

        // Check access: patient can only see their own records
        if (req.user.role === 'patient' && record.patient_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        res.json({
            success: true,
            data: { record }
        });
    } catch (error) {
        console.error('Get record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get records by patient ID
const getRecordsByPatient = async (req, res) => {
    try {
        const { patient_id } = req.params;

        // Check access: patients can only see their own records
        if (req.user.role === 'patient' && parseInt(patient_id) !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        const records = await ImmunizationRecord.findByPatientId(patient_id);

        res.json({
            success: true,
            data: { records }
        });
    } catch (error) {
        console.error('Get patient records error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update record (Doctor only)
const updateRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const { vaccine_id, date_given, notes } = req.body;

        const record = await ImmunizationRecord.findById(id);
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Record not found'
            });
        }

        // Verify vaccine exists if provided
        if (vaccine_id) {
            const vaccine = await Vaccine.findById(vaccine_id);
            if (!vaccine) {
                return res.status(404).json({
                    success: false,
                    message: 'Vaccine not found'
                });
            }
        }

        const updateData = {
            vaccine_id: vaccine_id || record.vaccine_id,
            date_given: date_given || record.date_given,
            notes: notes !== undefined ? notes : record.notes
        };

        const updated = await ImmunizationRecord.update(id, updateData);
        if (!updated) {
            return res.status(400).json({
                success: false,
                message: 'Failed to update record'
            });
        }

        const updatedRecord = await ImmunizationRecord.findById(id);

        res.json({
            success: true,
            message: 'Record updated successfully',
            data: { record: updatedRecord }
        });
    } catch (error) {
        console.error('Update record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete record (Doctor only)
const deleteRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const record = await ImmunizationRecord.findById(id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Record not found'
            });
        }

        const deleted = await ImmunizationRecord.delete(id);
        if (!deleted) {
            return res.status(400).json({
                success: false,
                message: 'Failed to delete record'
            });
        }

        res.json({
            success: true,
            message: 'Record deleted successfully'
        });
    } catch (error) {
        console.error('Delete record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = {
    createRecord,
    getAllRecords,
    getRecordById,
    getRecordsByPatient,
    updateRecord,
    deleteRecord
};

