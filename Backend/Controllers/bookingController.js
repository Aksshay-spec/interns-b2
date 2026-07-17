const { PrismaClient, Prisma } = require("@prisma/client");

const prisma = new PrismaClient();

const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, time, reason } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!doctorId || !date || !time) {
      return res.status(400).json({
        message: "doctorId, date and time are required.",
      });
    }

    // Find patient profile
    const patient = await prisma.patient.findUnique({
      where: {
        userId,
      },
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found.",
      });
    }

    // Convert date to Date object
    const appointmentDate = new Date(date);

    if (isNaN(appointmentDate.getTime())) {
      return res.status(400).json({
        message: "Invalid date format.",
      });
    }

    appointmentDate.setHours(0, 0, 0, 0);

    // Check if slot already exists
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        doctorId: Number(doctorId),
        date: appointmentDate,
        time,
        status: {
          not: "CANCELLED",
        },
      },
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This appointment slot is already booked.",
      });
    }

    // Create appointment
    const newAppointment = await prisma.appointment.create({
      data: {
        doctorId: Number(doctorId),
        patientId: patient.id,
        date: appointmentDate,
        time,
        reason,
        status: "CONFIRMED",
      },
      include: {
        doctor: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });

    return res.status(201).json({
      message: "Appointment booked successfully.",
      appointment: {
        id: newAppointment.id,
        doctorName: newAppointment.doctor.user.name,
        specialization: newAppointment.doctor.specialization,
        date: newAppointment.date,
        time: newAppointment.time,
        status: newAppointment.status,
      },
    });
  } catch (error) {
    // Handle duplicate booking (if unique constraint exists)
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        message: "This appointment slot has already been booked.",
      });
    }

    next(error);
  }
};

module.exports = {
  bookAppointment,
};