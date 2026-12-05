import express from "express";
import { createOrder, getAllOrders, getOrderReceipt, getOverviewStats, updateOrderStatus, } from "../controllers/orderController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public storefront routes
router.post("/", createOrder);
router.get("/receipt/:orderNumber", getOrderReceipt);

// Protected admin routes
router.get("/overview", protectAdmin, getOverviewStats);
router.get("/", protectAdmin, getAllOrders);
router.patch("/:id/status", protectAdmin, updateOrderStatus);

export default router;