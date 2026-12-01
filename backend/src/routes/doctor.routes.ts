import { Router } from "express";
import { verifyToken, authorizeRoles } from "../middleware/auth.middleware.js";
import { addDoctor, getDoctors, getDoctor, deleteDoctor, updateDoctor, searchDoctor, updateDoctorStatus, getMyAppointments, updateDoctorProfile, updateScheduleTime } from "../controllers/doctor.controllers.js";
import { UserRole } from "../entities/doctor.js";

const router = Router();

router.post('/doctors', addDoctor);

router.get(
    '/doctors',
    getDoctors
);

router.get('/doctors/my-appointments', verifyToken, getMyAppointments);
router.put('/doctor/my-profile', verifyToken, updateDoctorProfile);
router.put('/doctor/scheduleTime', verifyToken, updateScheduleTime);
router.get('/doctors/search', verifyToken, authorizeRoles(UserRole.ADMIN), searchDoctor);
router.get('/doctors/:id', getDoctor);
router.delete('/doctors/:id', verifyToken, authorizeRoles(UserRole.ADMIN), deleteDoctor);
router.put('/doctors/:id', verifyToken, authorizeRoles(UserRole.ADMIN), updateDoctor);
router.patch('/doctor/:id/status', updateDoctorStatus);

export default router;
