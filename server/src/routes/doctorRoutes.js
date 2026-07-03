import express from "express";
import Doctor from "../models/Doctor.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      message: "Registration successful",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post("/register", async (req, res) => {
  try {
    const { name, specialization, clinicName, email, password } = req.body;

    // 1. validation check
    if (!name || !specialization || !clinicName || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // 2. duplicate email check
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // 3. create doctor
    const doctor = await Doctor.create({
      name,
      specialization,
      clinicName,
      email,
      password, // (optional: bcrypt later add karna)
    });

    res.status(201).json({
      message: "Registration successful",
      doctor,
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error); // 🔥 IMPORTANT
    res.status(500).json({
      message: error.message,
    });
  }
});
export default router;