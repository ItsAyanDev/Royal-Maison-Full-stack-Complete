import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import adminRoute from './routes/adminRoute.js'
import cookieParser from 'cookie-parser'
import path from 'path'
import fragranceRoutes from "./routes/FragranceRoute.js"
import orderRoutes from "./routes/orderRoutes.js"
import storefrontRoute from "./routes/storefrontRoute.js"
import messageRoute from './routes/messageRoute.js'

const app = express()
app.set("trust proxy", 1)

const allowedOrigins = [
    "http://localhost:4800",
    "http://localhost:3000",
    "http://localhost:3001",
    "https://royal-maison-software.vercel.app",
    "https://royal-maison-frontend.vercel.app"
]

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ credentials: true, origin: allowedOrigins }))
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))
app.use(cookieParser())

connectDB()

// route mounting
app.use("/api/admin", adminRoute)
app.use("/api/fragrances", fragranceRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/storefront", storefrontRoute)
app.use("/api/messages", messageRoute)

app.use((err, _req, res, _next) => {
    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message || "Upload failed.",
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
});

app.listen(process.env.PORT || 4800)