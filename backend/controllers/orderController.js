const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const Product = require("../models/Product");
const ApiError = require("../utils/ApiError");

// Stripe is only initialized if a key is configured, so the app still runs
// (with checkout disabled) in environments without Stripe set up.
const stripe = process.env.STRIPE_SECRET_KEY
  ? require("stripe")(process.env.STRIPE_SECRET_KEY)
  : null;

// @desc    Create a new order (after successful/COD payment)
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod, paymentResult } = req.body;

  if (!items || items.length === 0) {
    throw new ApiError(400, "No order items provided");
  }

  // Re-price server-side from the DB — never trust client-submitted prices
  let itemsPrice = 0;
  const verifiedItems = [];
  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) throw new ApiError(404, `Product not found: ${item.product}`);
    if (product.countInStock < item.quantity) {
      throw new ApiError(400, `Insufficient stock for ${product.name}`);
    }
    itemsPrice += product.price * item.quantity;
    verifiedItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || "",
      price: product.price,
      quantity: item.quantity,
    });
  }

  const shippingPrice = itemsPrice > 150 ? 0 : 12;
  const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  const order = await Order.create({
    user: req.user._id,
    items: verifiedItems,
    shippingAddress,
    paymentMethod: paymentMethod || "cod",
    paymentResult,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: paymentMethod === "stripe" && !!paymentResult,
    paidAt: paymentMethod === "stripe" && paymentResult ? new Date() : undefined,
  });

  // Decrement stock
  for (const item of verifiedItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { countInStock: -item.quantity },
    });
  }

  res.status(201).json({ success: true, data: order });
});

// @desc    Create a Stripe Checkout session for the cart
// @route   POST /api/orders/create-checkout-session
// @access  Private
const createCheckoutSession = asyncHandler(async (req, res) => {
  if (!stripe) {
    throw new ApiError(503, "Stripe is not configured on this server");
  }

  const { items } = req.body;
  if (!items || items.length === 0) {
    throw new ApiError(400, "No items provided");
  }

  const lineItems = [];
  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) throw new ApiError(404, `Product not found: ${item.product}`);
    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: product.name,
          images: product.images?.[0]?.url ? [product.images[0].url] : [],
        },
        unit_amount: Math.round(product.price * 100),
      },
      quantity: item.quantity,
    });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: lineItems,
    success_url: `${process.env.CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/cart`,
    metadata: { userId: req.user._id.toString() },
  });

  res.json({ success: true, data: { url: session.url, id: session.id } });
});

// @desc    Verify a completed Stripe Checkout session and create the order
// @route   GET /api/orders/checkout-session/:sessionId
// @access  Private
const verifyCheckoutSession = asyncHandler(async (req, res) => {
  if (!stripe) {
    throw new ApiError(503, "Stripe is not configured on this server");
  }

  const session = await stripe.checkout.sessions.retrieve(req.params.sessionId, {
    expand: ["line_items"],
  });

  if (session.payment_status !== "paid") {
    throw new ApiError(400, "Payment has not completed for this session");
  }

  // Idempotency: if an order already recorded this session, return it
  const existing = await Order.findOne({ "paymentResult.id": session.id });
  if (existing) {
    return res.json({ success: true, data: existing });
  }

  const lineItems = session.line_items.data;
  let itemsPrice = 0;
  const verifiedItems = [];

  for (const li of lineItems) {
    const product = await Product.findOne({ name: li.description });
    if (!product) continue;
    const quantity = li.quantity;
    itemsPrice += product.price * quantity;
    verifiedItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || "",
      price: product.price,
      quantity,
    });
    await Product.findByIdAndUpdate(product._id, { $inc: { countInStock: -quantity } });
  }

  const shippingPrice = itemsPrice > 150 ? 0 : 12;
  const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  const order = await Order.create({
    user: req.user._id,
    items: verifiedItems,
    shippingAddress: {
      street: "Provided at Stripe checkout",
      city: "-",
      postalCode: "-",
      country: "-",
    },
    paymentMethod: "stripe",
    paymentResult: {
      id: session.id,
      status: session.payment_status,
      updateTime: new Date().toISOString(),
    },
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: true,
    paidAt: new Date(),
  });

  res.status(201).json({ success: true, data: order });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/mine
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort("-createdAt");
  res.json({ success: true, data: orders });
});

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private (owner or admin)
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email");
  if (!order) throw new ApiError(404, "Order not found");

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to view this order");
  }

  res.json({ success: true, data: order });
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate("user", "name email").sort("-createdAt");
  res.json({ success: true, data: orders });
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, "Order not found");

  order.status = status;
  if (status === "delivered") order.isPaid = true;

  const updated = await order.save();
  res.json({ success: true, data: updated });
});

module.exports = {
  createOrder,
  createCheckoutSession,
  verifyCheckoutSession,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
