import express from 'express'
import { createMessage, getAllMessages, markAllMessagesRead } from '../controllers/messageController.js'

const router = express.Router()

router.post("/", createMessage)
router.get("/", getAllMessages);
router.patch("/mark-read", markAllMessagesRead);

export default router