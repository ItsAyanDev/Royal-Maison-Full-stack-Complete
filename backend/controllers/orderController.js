import Fragrance from "../models/Fragrance.js";
import Order from "../models/Order.js";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ALLOWED_ORDER_STATUSES = ["Pending", "Confirmed", "Dispatched", "Delivered", "Cancelled"];
const ALLOWED_PAYMENT_STATUSES = ["Unpaid", "Paid", "Refunded"];
const ALLOWED_PAYMENT_METHODS = ["COD", "Bank Transfer", "Card"];

const buildSlipResponse = (order) => ({
  orderNumber: order.orderNumber,
  customerName: order.customerName,
  customerEmail: order.customerEmail,
  customerPhone: order.customerPhone,
  shippingAddress: order.shippingAddress,
  items: order.items.map(({ name, volumeML, imageURL, quantity, price }) => ({
    name,
    volumeML,
    imageURL,
    quantity,
    price,
  })),
  subtotal: order.subtotal,
  shippingFee: order.shippingFee,
  totalAmount: order.totalAmount,
  paymentMethod: order.paymentMethod,
  paymentStatus: order.paymentStatus,
  orderStatus: order.orderStatus,
  createdAt: order.createdAt,
});

const generateOrderNumber = async () => {
  for (let attempt = 0; attempt < 5; attempt++) {
    const count = await Order.countDocuments();
    const suffix = Math.floor(100 + Math.random() * 900);
    const candidate = `RM-${1001 + count}-${suffix}`;
    const existing = await Order.exists({ orderNumber: candidate });
    if (!existing) return candidate;
  }
  return `RM-${Date.now().toString().slice(-7)}`;
};

// POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      shippingFee = 0,
      paymentMethod = "COD",
      notes = "",
    } = req.body;

    if (!customerName || !customerEmail || !customerPhone) {
      return res.status(400).json({
        success: false,
        message: "Customer name, email, and phone are required.",
      });
    }

    if (!shippingAddress?.street || !shippingAddress?.city) {
      return res.status(400).json({
        success: false,
        message: "Shipping street address and city are required.",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must include at least one fragrance.",
      });
    }

    const fragranceIds = items
      .map((item) => item.fragranceId || item.fragrance || item._id)
      .filter(Boolean);

    const dbFragrances = await Fragrance.find({ _id: { $in: fragranceIds } });
    const fragranceMap = new Map(dbFragrances.map((f) => [String(f._id), f]));

    let subtotal = 0;
    let totalCost = 0;
    const resolvedItems = [];

    for (const item of items) {
      const id = String(item.fragranceId || item.fragrance || item._id || "");
      const fragrance = fragranceMap.get(id);

      if (!fragrance) {
        return res.status(404).json({
          success: false,
          message: `Fragrance not found for ID: ${id}`,
        });
      }

      if (fragrance.inStock === false) {
        return res.status(400).json({
          success: false,
          message: `${fragrance.name} is currently out of stock.`,
        });
      }

      const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
      const itemPrice = Number(fragrance.price) || 0;
      const itemCost = Number(fragrance.costPrice) || 0;

      subtotal += itemPrice * quantity;
      totalCost += itemCost * quantity;

      resolvedItems.push({
        fragrance: fragrance._id,
        name: fragrance.name,
        volumeML: fragrance.volumeML,
        imageURL: fragrance.imageURL,
        quantity,
        costPrice: itemCost,
        price: itemPrice,
      });
    }

    const safePaymentMethod = ALLOWED_PAYMENT_METHODS.includes(paymentMethod) ? paymentMethod : "COD";
    const numericShipping = Math.max(0, Number(shippingFee) || 0);
    const totalAmount = subtotal + numericShipping;
    const netProfit = subtotal - totalCost;
    const orderNumber = await generateOrderNumber();

    const order = await Order.create({
      orderNumber,
      customerName: String(customerName).trim(),
      customerEmail: String(customerEmail).trim().toLowerCase(),
      customerPhone: String(customerPhone).trim(),
      shippingAddress: {
        street: String(shippingAddress.street).trim(),
        city: String(shippingAddress.city).trim(),
        postalCode: String(shippingAddress.postalCode || "").trim(),
      },
      items: resolvedItems,
      subtotal,
      shippingFee: numericShipping,
      totalAmount,
      totalCost,
      netProfit,
      paymentMethod: safePaymentMethod,
      paymentStatus: safePaymentMethod === "COD" ? "Unpaid" : "Paid",
      orderStatus: "Pending",
      notes: String(notes || "").trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      slip: buildSlipResponse(order),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to place order.",
    });
  }
};

// GET /api/orders/receipt/:orderNumber
export const getOrderReceipt = async (req, res) => {
  try {
    const cleanOrderNumber = String(req.params.orderNumber || "").trim().toUpperCase();
    const order = await Order.findOne({ orderNumber: cleanOrderNumber });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order receipt not found.",
      });
    }

    return res.status(200).json({
      success: true,
      slip: buildSlipResponse(order),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch order receipt.",
    });
  }
};

// GET /api/orders/overview
export const getOverviewStats = async (req, res) => {
  try {
    const currentYear = Number(req.query.year) || new Date().getFullYear();

    const [fragrances, validOrders] = await Promise.all([
      Fragrance.find().select("name category price costPrice inStock featured"),
      Order.find({ orderStatus: { $ne: "Cancelled" } }).select(
        "subtotal totalAmount totalCost netProfit orderStatus createdAt"
      ),
    ]);

    const totalOrders = validOrders.length;
    const fulfilledOrders = validOrders.filter((o) => o.orderStatus === "Delivered").length;
    const pendingOrders = validOrders.filter((o) =>
      ["Pending", "Confirmed", "Dispatched"].includes(o.orderStatus)
    ).length;

    const totalSales = validOrders.reduce((sum, o) => sum + (Number(o.subtotal) || 0), 0);
    const totalCostOfGoods = validOrders.reduce((sum, o) => sum + (Number(o.totalCost) || 0), 0);
    const netProfit = validOrders.reduce((sum, o) => sum + (Number(o.netProfit) || 0), 0);
    const profitMargin = totalSales > 0 ? Number(((netProfit / totalSales) * 100).toFixed(1)) : 0;

    const monthlyPerformance = MONTH_LABELS.map((month, idx) => ({
      month,
      monthIndex: idx,
      sales: 0,
      profit: 0,
      orders: 0,
    }));

    for (const order of validOrders) {
      const created = new Date(order.createdAt);
      if (created.getFullYear() === currentYear) {
        const monthIdx = created.getMonth();
        monthlyPerformance[monthIdx].sales += Number(order.subtotal) || 0;
        monthlyPerformance[monthIdx].profit += Number(order.netProfit) || 0;
        monthlyPerformance[monthIdx].orders += 1;
      }
    }

    const categoryCounts = new Map();
    for (const item of fragrances) {
      const cat = item.category || "Uncategorized";
      categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);
    }

    const totalPerfumes = fragrances.length;
    const collectionShare = Array.from(categoryCounts.entries())
      .map(([category, count]) => ({
        category,
        count,
        percentage: totalPerfumes > 0 ? Math.round((count / totalPerfumes) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    return res.status(200).json({
      success: true,
      year: currentYear,
      kpis: {
        totalOrders,
        fulfilledOrders,
        pendingOrders,
        totalSales,
        totalCostOfGoods,
        netProfit,
        profitMargin,
        totalPerfumes,
        activeCollections: collectionShare.length,
      },
      monthlyPerformance,
      collectionShare,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load overview metrics.",
    });
  }
};

// GET /api/orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders.",
    });
  }
};

// PATCH /api/orders/:id/status
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    if (orderStatus && !ALLOWED_ORDER_STATUSES.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    if (paymentStatus && !ALLOWED_PAYMENT_STATUSES.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status.",
      });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order updated successfully.",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update order.",
    });
  }
};