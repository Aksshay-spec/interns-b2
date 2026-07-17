const express = require('express')
const router = express.Router()



const registerPatient = require('../Controllers/PatientController')

router.post('/register',registerPatient)




module.exports=router