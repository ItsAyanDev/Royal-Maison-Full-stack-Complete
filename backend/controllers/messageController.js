import nodemailer from 'nodemailer'
import Message from '../models/Message.js'


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
})


export const createMessage = async (req, resp) => {
    try {

        const { subject, message } = req.body
        const { _id: customerId, name, email } = req.user || {}
        const phone = String(req.body.phone || req.user?.phone || "").trim()

        if (!customerId || !name || !email) {
            return resp.status(401).json({ success: false, message: "Please sign in to send an inquiry." })
        }

        if (!String(subject || "").trim() || !String(message || "").trim()) {
            return resp.status(400).json({
                success: false,
                message: "Inquiry subject and message are required."
            })
        }

        const savedMessage = await Message.create({
            customerId, name, email, phone, subject: String(subject).trim(),
            message: String(message).trim()
        })

        // The inquiry is persisted before notification. A mail provider outage
        // should not turn a successfully saved authenticated inquiry into a 500.
        try {
            await transporter.sendMail({
                from: `"Royal-Maison Concierge" <${process.env.EMAIL_USER}> `,
                to: process.env.EMAIL_USER || 'itscall.ayan@gmail.com',
                replyTo: email,
                subject: `[Royal Maison] ${subject} - ${name} `,
                text: `Name: ${name}\nEmail: ${email} Phone: ${phone}\nSubject: ${subject}\n\nMessage:\n${message}`,
            })
        } catch (mailError) {
            console.error("Inquiry saved, but concierge notification email failed:", mailError)
        }

        return resp.status(201).json({
            success: true,
            message: "Message Send Successfully.",
            data: savedMessage
        })

    } catch (error) {
        return resp.status(500).json({
            success: false,
            message: "internal server error from contanct",
            error: error.message
        })
    }
}
export const getAllMessages = async (req, resp) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        return resp.status(200).json({ success: true, messages });
    } catch (error) {
        return resp.status(500).json({ success: false, message: "Failed to fetch messages", error: error.message });
    }
};

export const markAllMessagesRead = async (req, resp) => {
    try {
        await Message.updateMany({ isRead: false }, { $set: { isRead: true } });
        return resp.status(200).json({ success: true, message: "All messages marked as read" });
    } catch (error) {
        return resp.status(500).json({ success: false, message: "Failed to update messages", error: error.message });
    }
};
