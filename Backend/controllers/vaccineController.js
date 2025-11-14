const Vaccine = require('../models/Vaccine');

// Create a new vaccine (Doctor only)
const createVaccine = async (req, res) => {
    try {
        const { name, description, age_group } = req.body;

        // Validation
        if (!name || !age_group) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name and age_group'
            });
        }

        const vaccineId = await Vaccine.create({ name, description, age_group });
        const vaccine = await Vaccine.findById(vaccineId);

        res.status(201).json({
            success: true,
            message: 'Vaccine created successfully',
            data: { vaccine }
        });
    } catch (error) {
        console.error('Create vaccine error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all vaccines
const getAllVaccines = async (req, res) => {
    try {
        const vaccines = await Vaccine.findAll();

        res.json({
            success: true,
            data: { vaccines }
        });
    } catch (error) {
        console.error('Get vaccines error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get vaccine by ID
const getVaccineById = async (req, res) => {
    try {
        const { id } = req.params;
        const vaccine = await Vaccine.findById(id);

        if (!vaccine) {
            return res.status(404).json({
                success: false,
                message: 'Vaccine not found'
            });
        }

        res.json({
            success: true,
            data: { vaccine }
        });
    } catch (error) {
        console.error('Get vaccine error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update vaccine (Doctor only)
const updateVaccine = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, age_group } = req.body;

        const vaccine = await Vaccine.findById(id);
        if (!vaccine) {
            return res.status(404).json({
                success: false,
                message: 'Vaccine not found'
            });
        }

        const updateData = {
            name: name || vaccine.name,
            description: description !== undefined ? description : vaccine.description,
            age_group: age_group || vaccine.age_group
        };

        const updated = await Vaccine.update(id, updateData);
        if (!updated) {
            return res.status(400).json({
                success: false,
                message: 'Failed to update vaccine'
            });
        }

        const updatedVaccine = await Vaccine.findById(id);

        res.json({
            success: true,
            message: 'Vaccine updated successfully',
            data: { vaccine: updatedVaccine }
        });
    } catch (error) {
        console.error('Update vaccine error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete vaccine (Doctor only)
const deleteVaccine = async (req, res) => {
    try {
        const { id } = req.params;
        const vaccine = await Vaccine.findById(id);

        if (!vaccine) {
            return res.status(404).json({
                success: false,
                message: 'Vaccine not found'
            });
        }

        const deleted = await Vaccine.delete(id);
        if (!deleted) {
            return res.status(400).json({
                success: false,
                message: 'Failed to delete vaccine'
            });
        }

        res.json({
            success: true,
            message: 'Vaccine deleted successfully'
        });
    } catch (error) {
        console.error('Delete vaccine error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = {
    createVaccine,
    getAllVaccines,
    getVaccineById,
    updateVaccine,
    deleteVaccine
};

