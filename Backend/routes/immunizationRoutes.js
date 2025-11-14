const express = require('express');
const router = express.Router();
const immunizationController = require('../controllers/immunizationController');
const authenticate = require('../middleware/auth');
const checkRole = require('../middleware/roleCheck');

// All routes require authentication
router.use(authenticate);

// Get routes (accessible to both patients and doctors)
router.get('/', immunizationController.getAllRecords);
router.get('/:id', immunizationController.getRecordById);
router.get('/patient/:patient_id', immunizationController.getRecordsByPatient);

// Doctor-only routes
router.post('/', checkRole('doctor'), immunizationController.createRecord);
router.put('/:id', checkRole('doctor'), immunizationController.updateRecord);
router.delete('/:id', checkRole('doctor'), immunizationController.deleteRecord);

module.exports = router;

