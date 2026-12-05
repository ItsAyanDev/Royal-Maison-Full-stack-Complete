import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import Admin from '../models/Admin.js'

const isProd = process.env.NODE_ENV === 'production'
const COOKIE_NAME = "rm_token"
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000
const COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    maxAge: SEVEN_DAYS_MS,
    path: '/'
}
const CLEAR_COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    path: '/'
}

export const adminLogin = async (req, resp) => {
    try {

        const { email, password } = req.body
        if (!email || !password) {
            return resp.status(400).json({
                message: "all fields are required!"
            })
        }

        const admin = await Admin.findOne({ email: email.toLowerCase().trim() })
        if (!admin) {
            return resp.status(401).json({
                message: "Ivalid email try correct email!"
            })
        }


        const isPasswordValid = await bcrypt.compare(password, admin.password)
        if (!isPasswordValid) {
            return resp.status(401).json({
                message: "Ivalid password try correct password!"
            })
        }

        const payload = { id: admin._id, email: admin.email, role: admin.role }
        const secret = process.env.JWT_SECRET
        if (!secret) {
            throw new Error("JWT_SECRET missing!")
        }

        const token = jwt.sign(
            payload, secret, { expiresIn: "7d" }
        )
        resp.cookie(
            COOKIE_NAME,
            token,
            COOKIE_OPTIONS
        )

        return resp.status(200).json({
            message: "login successful.",
            admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }
        });


    } catch (error) {
        console.log("Admin error login: ", error.message);
        return resp.status(500).json({ message: "internal server error from login." })
    }
}
export const me = async (req, resp) => {
    return resp.status(200).json({
        admin: req.admin
    })
}
export const adminLogout = async (req, resp) => {
    resp.clearCookie(COOKIE_NAME, CLEAR_COOKIE_OPTIONS)
    return resp.status(200).json({
        success: true,
        message: "Logged out successfully."
    })
}
export const adminPasswordChange = async (req, resp) => {
    try {
        const { currentPassword, newPassword } = req.body
        if (!currentPassword || !newPassword) {
            return resp.status(400).json({
                success: false,
                message: "prev password and new password must be enter."
            })
        }

        if (newPassword.length < 6) {
            return resp.status(400).json({
                success: false,
                message: "password must be at latest 6 charectors long!"
            })
        }

        const admin = await Admin.findById(req.admin._id)
        if (!admin) {
            return resp.status(404).json({
                success: false,
                message: "Admin not found."
            })
        }

        const isMatch = await bcrypt.compare(currentPassword, admin.password)
        if (!isMatch) {
            return resp.status(401).json({
                success: false,
                message: "Current password is incorrect!"
            })
        }

        admin.password = await bcrypt.hash(newPassword, 10)
        await admin.save()

        resp.clearCookie(COOKIE_NAME, CLEAR_COOKIE_OPTIONS)

        return resp.status(200).json({
            success: true,
            message: "password chnaged successfully. please log in again."
        })

    } catch (error) {
        console.log("Internal server error: ", error.message);
        return resp.status(500).json({
            message: "internal server error from change password!"
        })
    }
}