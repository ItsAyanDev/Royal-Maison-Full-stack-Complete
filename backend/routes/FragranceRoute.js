import express from 'express'
import path from 'path'
import fs from 'fs'
import multer from 'multer'
import { createFragrance, deleteFragrance, getFragrances, updateFragrance } from '../controllers/fragranceController.js'
import { protectAdmin } from '../middleware/authMiddleware.js'

const uploadDir = path.join(process.cwd(), 'uploads')
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}
const fileFilter = (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true)
    } else {
        cb(new Error("Only image files are allowed!"), false)
    }
}
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir)
    },
    filename: (_req, _file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        const ext = path.extname(_file.originalname).toLowerCase();
        cb(null, `fragrance-${uniqueSuffix}${ext}`)
    }
})
const upload = multer({
    storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 }
})

const router = express.Router()

router.post('/', protectAdmin, upload.single("image"), createFragrance)
router.get('/', getFragrances)
router.patch("/:id", protectAdmin, upload.single("image"), updateFragrance);
router.delete("/:id", protectAdmin, deleteFragrance)

export default router