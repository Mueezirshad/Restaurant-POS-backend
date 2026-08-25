const order = require("../models/order");

const createOrder = async (req, res) => {
  try {
    const {
      orderNumber,
      items,
      subtotal,
      discount,
      total,
      paymentMethod,
    } = req.body;

    const order = await order.create({
      orderNumber,
      items,
      subtotal,
      discount,
      total,
      paymentMethod,
    });

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
};