const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const doctorRoutes = require("./Routes/Doctor/DoctorRoutes");
const PatientRoutes = require('./Routes/PatientRoutes')
const searchDoctorRoutes = require('./Routes/Doctor/searchDoctorRoutes')
const AuthRoutes = require("./Routes/AuthRoutes")
const DoctorSpecialistRoutes = require('./Routes/Doctor/DoctorSpecialistRoutes')
const BookAppointmentsRoutes = require('./Routes/BookAppointmentsRoutes')
const AppointmentRoutes = require("./Routes/AppointmentRoutes")
const ScheduleRoutes = require('./Routes/Doctor/ScheduleRoutes');

const app = express();


app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.use("/api/user",AuthRoutes)
app.use("/auth/doctors", doctorRoutes);
app.use('/auth/patient',PatientRoutes);
app.use('/api/doctors',DoctorSpecialistRoutes)
app.use('/api/doctors',searchDoctorRoutes)
app.use('/api/appointments',BookAppointmentsRoutes)
app.use("/api/appointments",AppointmentRoutes)
app.use("/api/doctors",ScheduleRoutes)


module.exports = app;
