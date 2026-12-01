import { Router } from "express";
import { createAppointment, getAppointments, getAppointment, deleteAppointment, updateAppointment, getMyAppointments, getBookedSlots } from "../controllers/appointment.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router()

router.get('/appointments', getAppointments);
router.get('/my-appointments', verifyToken, getMyAppointments);
router.post('/doctors/:doctorId/patients',verifyToken, createAppointment);
router.get('/doctors/:doctorId/booked-slots', getBookedSlots);
router.get('/appointment/:id', getAppointment);
router.delete('/appointment/:id', deleteAppointment);
router.patch('/appointment/:id/status', updateAppointment);

export default router;
