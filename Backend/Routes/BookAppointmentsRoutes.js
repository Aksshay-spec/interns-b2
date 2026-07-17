const express = require('express')
const router = express.Router()
const authMiddleware = require('../Middleware/Authorization')


const {bookAppointment} = require('../Controllers/bookingController')

router.post('/book',authMiddleware,bookAppointment);

module.exports=router