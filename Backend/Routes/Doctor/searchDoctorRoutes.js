const express = require("express");
const router = express.Router();
const searchDoctorsByCondition = require("../../Controllers/Doctor/searchDoctorController")


router.get("/search", searchDoctorsByCondition);

module.exports=router