const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const updateSchedule = async (req, res) => {
  try {
    // 1. JWT Token se logged-in user ki ID milegi
    const userId = req.user.userId; 
    
    // 2. Frontend se aaya hua naya schedule object
    const { schedule } = req.body;

    if (!schedule) {
      return res.status(400).json({ success: false, message: "Schedule data is required" });
    }

    // 3. Pehle check karein ki is userId se juda Doctor exist karta hai ya nahi
    const doctor = await prisma.doctor.findUnique({
      where: { userId: userId }
    });

    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor profile not found for this user." });
    }

    // 4. Doctor table mein schedule ko update kar dein
    const updatedDoctor = await prisma.doctor.update({
      where: { id: doctor.id },
      data: { 
        schedule: schedule // JSON data seedha save ho jayega
      }
    });

    res.status(200).json({
      success: true,
      message: "Schedule updated successfully",
      schedule: updatedDoctor.schedule
    });

  } catch (error) {
    console.error("Error updating schedule:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while updating schedule."
    });
  }
};

module.exports =  {updateSchedule} ;