import { BrowserRouter, Routes, Route ,Navigate} from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import DashboardLayout from './components/Patient/Layout/DashboardLayout';
import DoctorDashboard from './Pages/Doctor/DoctorDashboard';
import HospitalDashboard from './Pages/HospitalDashboard';
import ProtectedRoute from './Protection/ProtectedRoute';
import PatientDashboard from './Pages/Patient/PatientDashboard';
import './App.css'
import BookAppointment from './Pages/Patient/BookAppointment/BookAppointment';
import SelectDate from './Pages/Patient/BookAppointment/SelectDate';
import SelectTime from './Pages/Patient/BookAppointment/SelectTime';
import PatientDetails from './Pages/Patient/BookAppointment/PatientDetails';
import ReviewBooking from './Pages/Patient/BookAppointment/ReviewBooking';
import BookingSuccess from './Pages/Patient/BookAppointment/BookingSuccess';
import MyAppointments from './Pages/Patient/MyAppointments';
import DoctorRegister from './Pages/Admin/DoctorRegister';
import AdminDashboardLayout from './components/Admin/Layouts/AdminDashboardLayout';
import AdminDashboard from './Pages/Admin/AdminDashboard';
import DoctorSchedule from './Pages/Doctor/DoctorSchedule';
import DoctorDashboardLayout from './components/Doctor/Dashboard/DoctorDashboardLayout';


function App() {
  
return (
        <>
        <BrowserRouter>
        <Routes>
  <Route path='/' element={<LoginPage/>} />
       <Route element={<ProtectedRoute />}>
        
  <Route path="/patient" element={<DashboardLayout />}>
    <Route index element={<Navigate to="dashboard" replace />} />
    <Route path="dashboard" element={<PatientDashboard />} />
    <Route path="book" element={<BookAppointment />} />                {/* Step 1: Select Doctor */}
          <Route path="book/date" element={<SelectDate />} />          {/* Step 2: Select Date */}
          <Route path="book/time" element={<SelectTime />} />          {/* Step 3: Select Time */}
          <Route path="book/details" element={<PatientDetails/>} />   {/* Step 4: Fill Details */}
          <Route path="book/review" element={<ReviewBooking/>} />     {/* Step 5: Confirm & Book */}
          <Route path="book/success" element={<BookingSuccess/>} />
    <Route path='appointments' element={<MyAppointments/>}  />      {/* Step 6: Ticket / Success */}
  </Route>
  <Route path="/admin" element={<AdminDashboardLayout/>}>
    <Route index element={<Navigate to="dashboard" replace />} />
    <Route path="dashboard" element={<AdminDashboard/>} />
   <Route path='doctors' element={<DoctorRegister/>} />
  </Route>
      
       <Route path="/doctor" element={<DoctorDashboardLayout/>}>
    <Route index element={<Navigate to="dashboard" replace />} />
    <Route path="dashboard" element={<DoctorDashboard/>} />
   <Route path='schedule' element={<DoctorSchedule/>} />
  </Route>
  
 
  <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
</Route>
        </Routes>
        </BrowserRouter>
        </>
  )
}

export default App
