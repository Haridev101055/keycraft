const express = require("express");
const {
  createOrder,
  createCheckoutSession,
  verifyCheckoutSession,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/admin");

const router = express.Router();

router.post("/", protect, createOrder);
router.post("/create-checkout-session", protect, createCheckoutSession);
router.get("/checkout-session/:sessionId", protect, verifyCheckoutSession);
router.get("/mine", protect, getMyOrders);
router.get("/", protect, adminOnly, getAllOrders);
router.get("/:id", protect, getOrderById);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
