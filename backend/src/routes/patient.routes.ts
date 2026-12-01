import { Router } from "express";

import { getPatients, getPatient, searchPatient, createPatient, updateProfile } from "../controllers/patient.controllers.js";
import { authorizePermission, authorizeRoles, verifyToken } from "../middleware/auth.middleware.js";
import { UserRole } from "../entities/doctor.js";

const router = Router()

router.get('/patients', verifyToken , getPatients);
router.post('/patients', createPatient);
router.put('/updateProfile', verifyToken, updateProfile);
router.get('/patients/search', verifyToken, authorizeRoles(UserRole.ADMIN, UserRole.DOCTOR), searchPatient);
router.get('/patients/:id', verifyToken, authorizePermission({ roles: [UserRole.ADMIN], types: ["PATIENT"] }), getPatient);

export default router