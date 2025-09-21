const prisma = require('../utils/prisma');

/**
 * Create a new doctor
 */
const createDoctor = async (req, res, next) => {
  try {
    const { name, email, phone, specialization, experience, address } = req.body;

    // Validation
    if (!name || !email || !specialization) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and specialization are required.',
      });
    }

    // Create doctor
    const doctor = await prisma.doctor.create({
      data: {
        name,
        email: email.toLowerCase(),
        phone,
        specialization,
        experience: experience ? parseInt(experience) : null,
        address,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Doctor created successfully.',
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all doctors
 */
const getDoctors = async (req, res, next) => {
  try {
    const { specialization, search } = req.query;

    // Build filter conditions
    const where = {};
    
    if (specialization) {
      where.specialization = {
        contains: specialization,
        mode: 'insensitive',
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { specialization: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const doctors = await prisma.doctor.findMany({
      where,
      include: {
        mappings: {
          include: {
            patient: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      message: 'Doctors retrieved successfully.',
      data: doctors,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get doctor by ID
 */
const getDoctorById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const doctor = await prisma.doctor.findUnique({
      where: { id: parseInt(id) },
      include: {
        mappings: {
          include: {
            patient: true,
          },
        },
      },
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor retrieved successfully.',
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update doctor
 */
const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, phone, specialization, experience, address } = req.body;

    // Check if doctor exists
    const existingDoctor = await prisma.doctor.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingDoctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found.',
      });
    }

    // Update doctor AND store the updated result in a new variable
    const updatedDoctor = await prisma.doctor.update({
      where: { id: parseInt(id) },
      data: {
        ...(name && { name }),
        ...(email && { email: email.toLowerCase() }),
        ...(phone !== undefined && { phone }),
        ...(specialization && { specialization }),
        ...(experience !== undefined && { experience: experience ? parseInt(experience) : null }),
        ...(address !== undefined && { address }),
      },
    });

    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully.',
      // Return the NEW, updated data
      data: updatedDoctor,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete doctor
 */
const deleteDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if doctor exists
    const existingDoctor = await prisma.doctor.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingDoctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found.',
      });
    }

    // Delete doctor (this will also delete related mappings due to cascade)
    await prisma.doctor.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json({
      success: true,
      message: 'Doctor deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};
