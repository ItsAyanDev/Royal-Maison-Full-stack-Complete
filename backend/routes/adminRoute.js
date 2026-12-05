import express from 'express'
import { adminLogin, adminLogout, adminPasswordChange, me } from '../controllers/adminController.js'
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/login", adminLogin)
router.post("/logout", protectAdmin, adminLogout)
router.put("/change-password", protectAdmin, adminPasswordChange)
router.get("/me", protectAdmin, me)

export default router;