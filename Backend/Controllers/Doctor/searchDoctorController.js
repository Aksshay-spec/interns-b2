const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({});

const searchDoctorsByCondition = async (req, res) => {
  try {
    const { condition } = req.query;

    const doctors = await prisma.doctor.findMany({
      where: { 
        medicalConditions: {
          has: condition
        }
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = searchDoctorsByCondition;