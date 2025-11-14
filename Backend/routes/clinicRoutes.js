const express = require('express');
const router = express.Router();
const clinicController = require('../controllers/clinicController');
const authenticate = require('../middleware/auth');
const checkRole = require('../middleware/roleCheck');

// Public routes (all authenticated users can view)
router.get('/', authenticate, clinicController.getAllClinics);
router.get('/:id', authenticate, clinicController.getClinicById);

// Doctor-only routes
router.post('/', authenticate, checkRole('doctor'), clinicController.createClinic);
router.put('/:id', authenticate, checkRole('doctor'), clinicController.updateClinic);
router.delete('/:id', authenticate, checkRole('doctor'), clinicController.deleteClinic);

module.exports = router;

