const prisma = require('../utils/prisma');

/**
 * Create patient-doctor mapping (assign doctor to patient)
 */
const createMapping = async (req, res, next) => {
  try {
    const { patientId, doctorId } = req.body;
    const userId = req.user.id;

    // Validation
    if (!patientId || !doctorId) {
      return res.status(400).json({
        success: false,
        message: 'Patient ID and Doctor ID are required.',
      });
    }

    // Check if patient exists and belongs to authenticated user
    const patient = await prisma.patient.findFirst({
      where: {
        id: parseInt(patientId),
        userId,
      },
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or you do not have permission to access this patient.',
      });
    }

    // Check if doctor exists
    const doctor = await prisma.doctor.findUnique({
      where: { id: parseInt(doctorId) },
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found.',
      });
    }

    // Create mapping
    const mapping = await prisma.patientDoctorMapping.create({
      data: {
        patientId: parseInt(patientId),
        doctorId: parseInt(doctorId),
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Doctor assigned to patient successfully.',
      data: mapping,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all mappings
 */
const getMappings = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const mappings = await prisma.patientDoctorMapping.findMany({
      where: {
        patient: {
          userId,
        },
      },
      include: {
        patient: true,
        doctor: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      message: 'Mappings retrieved successfully.',
      data: mappings,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all doctors assigned to a specific patient
 */
const getDoctorsByPatientId = async (req, res, next) => {
  try {
    const { patient_id } = req.params;
    const userId = req.user.id;

    // Check if patient exists and belongs to authenticated user
    const patient = await prisma.patient.findFirst({
      where: {
        id: parseInt(patient_id),
        userId,
      },
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or you do not have permission to access this patient.',
      });
    }

    const mappings = await prisma.patientDoctorMapping.findMany({
      where: {
        patientId: parseInt(patient_id),
      },
      include: {
        doctor: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    // Extract doctors from mappings
    const doctors = mappings.map(mapping => ({
      ...mapping.doctor,
      mappingId: mapping.id,
      assignedAt: mapping.createdAt,
    }));

    res.status(200).json({
      success: true,
      message: 'Doctors assigned to patient retrieved successfully.',
      data: {
        patient,
        doctors,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove doctor from patient (delete mapping)
 */
const deleteMapping = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if mapping exists and user has permission
    const mapping = await prisma.patientDoctorMapping.findFirst({
      where: {
        id: parseInt(id),
        patient: {
          userId,
        },
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        message: 'Mapping not found or you do not have permission to delete this mapping.',
      });
    }

    // Delete mapping
    await prisma.patientDoctorMapping.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json({
      success: true,
      message: 'Doctor removed from patient successfully.',
      data: {
        deletedMapping: mapping,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMapping,
  getMappings,
  getDoctorsByPatientId,
  deleteMapping,
};
