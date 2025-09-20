const express = require('express');
const auth = require('../middleware/auth');
const {
  createMapping,
  getMappings,
  getDoctorsByPatientId,
  deleteMapping,
} = require('../controllers/mappingController');

const router = express.Router();

// All routes require authentication
router.use(auth);

// POST /api/mappings - Assign doctor to patient
router.post('/', createMapping);

// GET /api/mappings - Get all patient-doctor mappings
router.get('/', getMappings);

// GET /api/mappings/:patient_id - Get all doctors assigned to specific patient
router.get('/:patient_id', getDoctorsByPatientId);

// DELETE /api/mappings/:id - Remove doctor from patient
router.delete('/:id', deleteMapping);

module.exports = router;
