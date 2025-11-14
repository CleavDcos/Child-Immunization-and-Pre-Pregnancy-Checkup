const express = require('express');
const router = express.Router();
const vaccineController = require('../controllers/vaccineController');
const authenticate = require('../middleware/auth');
const checkRole = require('../middleware/roleCheck');

// Public routes (all authenticated users can view)
router.get('/', authenticate, vaccineController.getAllVaccines);
router.get('/:id', authenticate, vaccineController.getVaccineById);

// Doctor-only routes
router.post('/', authenticate, checkRole('doctor'), vaccineController.createVaccine);
router.put('/:id', authenticate, checkRole('doctor'), vaccineController.updateVaccine);
router.delete('/:id', authenticate, checkRole('doctor'), vaccineController.deleteVaccine);

module.exports = router;

