const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, updateOrderStatus, deleteOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, placeOrder);
router.get("/", protect, getMyOrders);
router.put("/:orderId/status", protect, updateOrderStatus);
router.delete("/:orderId", protect, deleteOrder);

module.exports = router;