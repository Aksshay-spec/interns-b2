const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({}); 

const specializationMap = {
  Cardiologist: ["Heart Problem", "High Blood Pressure", "Chest Pain"],
  Orthopedic: ["Bone Problem", "Joint Pain", "Fracture", "Back Pain"],
  Dermatologist: ["Skin Problem", "Acne", "Allergy", "Eczema"],
  Neurologist: ["Brain Problem", "Migraine", "Epilepsy"],
  Psychiatrist: ["Depression", "Anxiety", "Mental Health"],
  ENT: ["Ear Problem", "Nose Problem", "Throat Problem"],
  Ophthalmologist: ["Eye Problem", "Vision Problem"],
  Gastroenterologist: ["Stomach Problem", "Digestive Problem"],
  Pulmonologist: ["Lung Problem", "Breathing Problem", "Asthma"],
  Gynecologist: ["Pregnancy", "Women's Health"],
  Urologist: ["Kidney Problem", "Urine Problem"],
  Pediatrician: ["Child Health"],
};

const registerDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone, 
      specialization,
      clinicName,
      fee,
      experience,
      schedule
    } = req.body;

    const medicalConditions = specializationMap[specialization] || [];

    // Validation update: Phone bhi zaroori hai
    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password, and phone number are required",
      });
    }

    
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email },
          { phone: phone }
        ]
      }
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: existingUser.email === email ? "Email already exists" : "Phone number already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

   
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone, 
        role: "DOCTOR"
      }
    });

    // 2. Doctor Profile (Waisa hi rahega)
    const doctor = await prisma.doctor.create({
      data: {
        userId: user.id,
        specialization,
        clinicName: clinicName || "",
        fee,
        experience,
        medicalConditions,
        schedule: schedule || {}
      }
    });

    res.status(201).json({ success: true, user, doctor });
    
  } catch (err) {
    console.error("Doctor register error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = registerDoctor;