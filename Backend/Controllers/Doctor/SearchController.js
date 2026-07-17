const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({});

const searchDoctor = async (req, res) => {
   try {
     const { specialty } = req.query;
    
     const doctors = await prisma.doctor.findMany({
       where: { 
         specialization: specialty 
       },
       include: {
         user: {
           select: {
             name: true 
           }
         }
       }
     }); 
     
     res.status(200).json(doctors);
   } catch (error) {
     res.status(500).json({ 
        message: "Server Error", 
        errorMessage: error.message 
     });
   }
}

module.exports = searchDoctor;