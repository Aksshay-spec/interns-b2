const express = require('express')
const router = express.Router()
const auth = require("../Middleware/Authorization")


const loginUser = require('../Controllers/AuthController')

router.post('/login',loginUser)



module.exports=router