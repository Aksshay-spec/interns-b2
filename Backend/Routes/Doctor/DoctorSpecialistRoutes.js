const express = require('express')
const router = express.Router()
const searchDoctor = require('../../Controllers/Doctor/SearchController')


router.get('/specialist',searchDoctor)

module.exports=router