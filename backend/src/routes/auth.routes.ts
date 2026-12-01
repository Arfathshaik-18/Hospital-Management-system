import { Router } from "express";

import { loginUser, changeUserPassword } from "../controllers/auth.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();

router.post('/auth/login', loginUser);
router.put('/auth/change-password', verifyToken, changeUserPassword);

export default router;