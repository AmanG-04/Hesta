const prisma = require('../utils/prisma');

/**
 * Create a new patient
 */
const createPatient = async (req, res, next) => {
  try {
    const { name, email, phone, address, dateOfBirth, gender } = req.body;
    const userId = req.user.id;

    // Validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required.',
      });
    }

    // Create patient
    const patient = await prisma.patient.create({
      data: {
        name,
        email: email.toLowerCase(),
        phone,
        address,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        gender,
        userId,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Patient created successfully.',
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all patients for authenticated user
 */
const getPatients = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const patients = await prisma.patient.findMany({
      where: { userId },
      include: {
        mappings: {
          include: {
            doctor: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      message: 'Patients retrieved successfully.',
      data: patients,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get patient by ID
 */
const getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const patient = await prisma.patient.findFirst({
      where: {
        id: parseInt(id),
        userId,
      },
      include: {
        mappings: {
          include: {
            doctor: true,
          },
        },
      },
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Patient retrieved successfully.',
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update patient
 */
const updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, dateOfBirth, gender } = req.body;
    const userId = req.user.id;

    // Check if patient exists and belongs to user
    const existingPatient = await prisma.patient.findFirst({
      where: {
        id: parseInt(id),
        userId,
      },
    });

    if (!existingPatient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found.',
      });
    }

    // Update patient
    const patient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: {
        ...(name && { name }),
        ...(email && { email: email.toLowerCase() }),
        ...(phone !== undefined && { phone }),
        ...(address !== undefined && { address }),
        ...(dateOfBirth !== undefined && { dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null }),
        ...(gender !== undefined && { gender }),
      },
    });

    res.status(200).json({
      success: true,
      message: 'Patient updated successfully.',
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete patient
 */
const deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if patient exists and belongs to user
    const existingPatient = await prisma.patient.findFirst({
      where: {
        id: parseInt(id),
        userId,
      },
    });

    if (!existingPatient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found.',
      });
    }

    // Delete patient (this will also delete related mappings due to cascade)
    await prisma.patient.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json({
      success: true,
      message: 'Patient deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
};
