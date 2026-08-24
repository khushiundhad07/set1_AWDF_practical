const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// Create a new order
router.post("/", async (req, res, next) => {
  try {
    const {
      customer,
      restaurant,
      item,
      quantity,
      deliveryAddress,
    } = req.body;

    if (
      !customer ||
      !restaurant ||
      !item ||
      !quantity ||
      !deliveryAddress
    ) {
      return res.status(400).json({
        message: "All order fields are required",
      });
    }

    const order = await Order.create({
      customer,
      restaurant,
      item,
      quantity,
      deliveryAddress,
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Get all orders
router.get("/", async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .populate("restaurant", "name cuisine");

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});

// Get order by ID
router.get("/:id", async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer", "name email")
      .populate("restaurant", "name cuisine");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;