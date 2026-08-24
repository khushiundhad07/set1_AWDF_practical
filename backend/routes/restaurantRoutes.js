const express = require("express");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

// Add sample restaurants
router.post("/seed", async (req, res, next) => {
  try {
    const restaurants = await Restaurant.insertMany([
      {
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.5,
        isOpen: true,
      },
      {
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.2,
        isOpen: false,
      },
      {
        name: "Burger House",
        cuisine: "Fast Food",
        rating: 4.0,
        isOpen: true,
      },
    ]);

    res.status(201).json({
      message: "Restaurants added successfully",
      restaurants,
    });
  } catch (error) {
    next(error);
  }
});

// Get all restaurants
router.get("/", async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find().sort({ name: 1 });

    res.status(200).json(restaurants);
  } catch (error) {
    next(error);
  }
});

// Get restaurant by ID
router.get("/:id", async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    res.status(200).json(restaurant);
  } catch (error) {
    next(error);
  }
});

module.exports = router;