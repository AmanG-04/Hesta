const express = require('express');
const auth = require('../middleware/auth');
const {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} = require('../controllers/doctorController');

const router = express.Router();

// All routes require authentication
router.use(auth);

// POST /api/doctors - Create new doctor
router.post('/', createDoctor);

// GET /api/doctors - Get all doctors
router.get('/', getDoctors);

// GET /api/doctors/:id - Get doctor by ID
router.get('/:id', getDoctorById);

// PUT /api/doctors/:id - Update doctor
router.put('/:id', updateDoctor);

// DELETE /api/doctors/:id - Delete doctor
router.delete('/:id', deleteDoctor);

module.exports = router;
