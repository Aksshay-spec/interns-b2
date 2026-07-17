// File: controllers/appointmentController.js
const { PrismaClient } = require('@prisma/client'); // Agar Prisma use kar rahe hain
const prisma = new PrismaClient();

// Get Logged-in Patient's Appointments
exports.getMyAppointments = async (req, res) => {
  try {
    // req.user.id auth middleware se aayega (JWT token se)
    const userId = req.user.userId; 

    // Database se appointments find karo
    const appointments = await prisma.appointment.findMany({
      where: { 
        patient: { userId: userId } // Sirf is patient ke appointments
      },
      include: {
        doctor: {
          include: { user: true } // Doctor ka naam aur details bhi sath lao
        }
      },
      orderBy: { date: 'desc' } // Naye appointments sabse upar
    });

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Server error while fetching appointments" });
  }
};

// File: controllers/appointmentController.js

// Cancel an Appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params; // URL se appointment ID milegi
    const userId = req.user.userId; 

    // Pehle check karo ki appointment exist karta hai aur isi user ka hai
    const appointment = await prisma.appointment.findUnique({
      where: { id: id },
      include: { patient: true }
    });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Security check: Kya yeh usi patient ka appointment hai?
    if (appointment.patient.userId !== userId) {
      return res.status(403).json({ message: "Not authorized to cancel this appointment" });
    }

    // Status update kardo
    const updatedAppointment = await prisma.appointment.update({
      where: { id: id },
      data: { status: "CANCELLED" }
    });

    res.status(200).json({ message: "Appointment cancelled successfully", appointment: updatedAppointment });
  } catch (error) {
    console.error("Error cancelling appointment:", error);
    res.status(500).json({ message: "Server error while cancelling appointment" });
  }
};