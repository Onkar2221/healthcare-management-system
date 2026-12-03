const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

// Post api
router.post("/user", async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      message: "User created successfully...!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// Get api -- fetch all user
router.get("/users", async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      message: "Users fetched successfully...!",
      data: users,
    });
  } catch (error) {
    next(error);
  }
});

// Get api -- fetch Single user
router.get("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully...!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// PUT API - Update User
router.put("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true, //Returns updated user.    [ Without it → Return the old user (before updating) ]
      runValidators: true, // Checks schema validation
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User updated successfully...!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH API - Partially Update User
router.patch("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User partially updated successfully...!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE API - Delete User
router.delete("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully...!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// Test Centralized Error Middleware
router.get("/test-error", (req, res, next) => {
  const error = new Error("Something went wrong!");

  next(error);
});

// What happens here?
// - new Error() creates an error.
// - next(error) sends that error to Express.
// - Express forwards it to errorMiddleware.js.
// - Our middleware sends the error response to Postman.

module.exports = router;
