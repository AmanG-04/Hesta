const express = require('express');
const auth = require('../middleware/auth');
const {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} = require('../controllers/patientController');

const router = express.Router();

// All routes require authentication
router.use(auth);

// POST /api/patients - Create new patient
router.post('/', createPatient);

// GET /api/patients - Get all patients for authenticated user
router.get('/', getPatients);

// GET /api/patients/:id - Get patient by ID
router.get('/:id', getPatientById);

// PUT /api/patients/:id - Update patient
router.put('/:id', updatePatient);

// DELETE /api/patients/:id - Delete patient
router.delete('/:id', deletePatient);

module.exports = router;
