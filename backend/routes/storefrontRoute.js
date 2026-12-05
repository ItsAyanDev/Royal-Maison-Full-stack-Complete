import express from 'express'

import { getStorefront, updateStorefront } from '../controllers/storefrontController.js'

const router = express.Router()

router.get("/", getStorefront)
router.put("/", updateStorefront)

export default router