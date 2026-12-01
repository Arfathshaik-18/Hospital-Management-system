import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import ChangePassword from "./pages/ChangePassword"
import AdminDoctorsPage from "./pages/AdminDoctors"
import Layout from "./components/Layout"
import DoctorDetails from "./pages/DoctorDetails"
import AddDoctor from "./pages/AddDoctor"
import UpdateDoctor from "./pages/UpdateDoctor"
import AdminPatients from "./pages/AdminPatients"
import PatientDetails from "./pages/PatientDetails"
import AdminAppointments from "./pages/AdminAppointments"
import AppointmentDetails from "./pages/AppointmentDetails"
import Home from "./pages/Home"
import SignUp from "./pages/SignUp"
import PatientAppointments from "./pages/PatientAppointments"
import UpdatePatientProfile from "./pages/UpdatePatientProfile"
import DoctorAppointments from "./pages/DoctorAppointments"
import UpdateDoctorProfile from "./pages/UpdateDoctorProfile"
import DoctorCard from "./components/DoctorCard"
import Doctors from './pages/Doctors'
import ScheduleTime from "./pages/ScheduleTime"
import Appointment from "./pages/Appointment"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route element={<Layout />} >
          <Route path="/" element={<Home />} />
          <Route path='/admin/doctors' element={<AdminDoctorsPage />} />
          <Route path='/doctor/:id' element={<DoctorDetails />} />
          <Route path="/addDoctor" element={<AddDoctor />} />
          <Route path="/updateDoctor/:id" element={<UpdateDoctor />} />
          <Route path="/admin/patients" element={<AdminPatients />} />
          <Route path="/patient/:id" element={<PatientDetails />} />
          <Route path="/admin/appointments" element={<AdminAppointments />} />
          <Route path="/appointment/:id" element={<AppointmentDetails />} />
          <Route path='/myAppointments' element={<PatientAppointments />} />
          <Route path='/updateProfile' element={<UpdatePatientProfile />} />
          <Route path="/doctor/myAppointments" element={<DoctorAppointments />} />
          <Route path="/doctor/updateProfile" element={<UpdateDoctorProfile />} />
          <Route path="/doctorCard" element={ <DoctorCard />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/scheduleTime" element={<ScheduleTime />} />
          <Route path="/book-appointment/:doctorId" element={<Appointment />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App