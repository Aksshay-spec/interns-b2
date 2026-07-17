// File: routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();
const { getMyAppointments, cancelAppointment } = require('../Controllers/appointmentController');

const authMiddleware = require('../Middleware/Authorization')


router.get('/me', authMiddleware, getMyAppointments);
router.patch('/:id/cancel', authMiddleware, cancelAppointment);

module.exports = router;