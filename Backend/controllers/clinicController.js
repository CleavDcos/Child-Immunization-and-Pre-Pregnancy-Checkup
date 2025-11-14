const Clinic = require('../models/Clinic');

// Create a new clinic (Doctor only)
const createClinic = async (req, res) => {
    try {
        const { name, address, contact } = req.body;

        // Validation
        if (!name || !address || !contact) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name, address, and contact'
            });
        }

        const clinicId = await Clinic.create({ name, address, contact });
        const clinic = await Clinic.findById(clinicId);

        res.status(201).json({
            success: true,
            message: 'Clinic created successfully',
            data: { clinic }
        });
    } catch (error) {
        console.error('Create clinic error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all clinics
const getAllClinics = async (req, res) => {
    try {
        const clinics = await Clinic.findAll();

        res.json({
            success: true,
            data: { clinics }
        });
    } catch (error) {
        console.error('Get clinics error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get clinic by ID
const getClinicById = async (req, res) => {
    try {
        const { id } = req.params;
        const clinic = await Clinic.findById(id);

        if (!clinic) {
            return res.status(404).json({
                success: false,
                message: 'Clinic not found'
            });
        }

        res.json({
            success: true,
            data: { clinic }
        });
    } catch (error) {
        console.error('Get clinic error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update clinic (Doctor only)
const updateClinic = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, address, contact } = req.body;

        const clinic = await Clinic.findById(id);
        if (!clinic) {
            return res.status(404).json({
                success: false,
                message: 'Clinic not found'
            });
        }

        const updateData = {
            name: name || clinic.name,
            address: address || clinic.address,
            contact: contact || clinic.contact
        };

        const updated = await Clinic.update(id, updateData);
        if (!updated) {
            return res.status(400).json({
                success: false,
                message: 'Failed to update clinic'
            });
        }

        const updatedClinic = await Clinic.findById(id);

        res.json({
            success: true,
            message: 'Clinic updated successfully',
            data: { clinic: updatedClinic }
        });
    } catch (error) {
        console.error('Update clinic error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete clinic (Doctor only)
const deleteClinic = async (req, res) => {
    try {
        const { id } = req.params;
        const clinic = await Clinic.findById(id);

        if (!clinic) {
            return res.status(404).json({
                success: false,
                message: 'Clinic not found'
            });
        }

        const deleted = await Clinic.delete(id);
        if (!deleted) {
            return res.status(400).json({
                success: false,
                message: 'Failed to delete clinic'
            });
        }

        res.json({
            success: true,
            message: 'Clinic deleted successfully'
        });
    } catch (error) {
        console.error('Delete clinic error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = {
    createClinic,
    getAllClinics,
    getClinicById,
    updateClinic,
    deleteClinic
};

