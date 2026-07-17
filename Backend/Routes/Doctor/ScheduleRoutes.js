const express = require('express');
const router = express.Router();
const { updateSchedule } = require('../../Controllers/Doctor/DoctorSchedule');
const authMiddleware = require('../../Middleware/Authorization'); // Aapka JWT middleware

// PATCH request kyunki hum existing data ka ek hissa (schedule) update kar rahe hain
router.patch('/update-Schedule', authMiddleware, updateSchedule);

module.exports = router;