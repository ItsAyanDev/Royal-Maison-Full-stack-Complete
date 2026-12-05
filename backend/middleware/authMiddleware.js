import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'


export const protectAdmin = async (req, resp, next) => {
    try {
        const token = req.cookies?.rm_token
        if (!token) {
            return resp.status(401).json({
                success: false,
                message: "Not authorized: Please Log in as admin."
            })
        }

        const secret = process.env.JWT_SECRET
        if (!secret) {
            return resp.status(500).json({
                success: false,
                message: "JWT_SECRET is not configured!"
            })
        }

        const decode = await jwt.verify(token, secret)

        const admin = await Admin.findById(decode.id).select('-password')
        if (!admin) {
            return resp.status(401).json({
                success: false,
                message: "admin account not longer exists."
            })
        }

        req.admin = admin
        return next()
    } catch (error) {
        return resp.status(401).json({
            message: "Invalid or expired token. Please log in again.",
        });
    }
}