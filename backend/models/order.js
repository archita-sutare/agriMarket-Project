const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
    id: Number,
    name: String,
    price: Number,
    unit: String,
    quantity: Number,
    img: String,
    farmerName: String,
    category: String,
});

const orderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        orderId: { type: String, required: true, unique: true },
        txnId: { type: String, default: "" },
        items: [orderItemSchema],
        total: { type: String, required: true },
        address: { type: String, required: true },
        method: { type: String, default: "upi" },
        status: {
            type: String,
            enum: ["Order Placed", "Processing", "Out for Delivery", "Delivered", "Cancelled", "Refund Requested", "Replacement Requested"],
            default: "Order Placed",
        },
        replacementReason: { type: String, default: "" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);