import express from 'express'
import { createMessage, getAllMessages, markAllMessagesRead } from '../controllers/messageController.js'
import { protectCustomer } from '../middleware/customerAuthMiddleware.js'

const router = express.Router()

router.post("/", protectCustomer, (req, _res, next) => {
  req.user = req.customer
  next()
}, createMessage)
router.get("/", getAllMessages);
router.patch("/mark-read", markAllMessagesRead);

export default router
