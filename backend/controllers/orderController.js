const Order = require("../models/order");
const User = require("../models/User");

// @route  POST /api/orders — Place new order
const placeOrder = async (req, res) => {
    try {
        const { orderId, txnId, items, total, address, method } = req.body;

        if (!orderId || !items || !total || !address) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        const order = await Order.create({
            user: req.user._id,
            orderId,
            txnId: txnId || "",
            items,
            total,
            address,
            method: method || "upi",
            status: "Order Placed",
        });

        res.status(201).json({ success: true, message: "Order placed successfully", order });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @route  GET /api/orders — Get all orders of logged in user
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @route  PUT /api/orders/:orderId/status — Update order status
const updateOrderStatus = async (req, res) => {
    try {
        const { status, replacementReason } = req.body;
        const order = await Order.findOne({ orderId: req.params.orderId, user: req.user._id });

        if (!order) return res.status(404).json({ success: false, message: "Order not found" });

        order.status = status;
        if (replacementReason) order.replacementReason = replacementReason;
        await order.save();

        res.json({ success: true, message: "Order status updated", order });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @route  DELETE /api/orders/:orderId — Delete order record
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findOneAndDelete({ orderId: req.params.orderId, user: req.user._id });
        if (!order) return res.status(404).json({ success: false, message: "Order not found" });
        res.json({ success: true, message: "Order deleted" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { placeOrder, getMyOrders, updateOrderStatus, deleteOrder };