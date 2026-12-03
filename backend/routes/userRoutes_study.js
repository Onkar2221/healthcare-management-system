const express = require("express");
const User = require("../models/userModel.js");

const router = express.Router(); //express.Router() creates a router object.

router.get("/", (request, response) => {
  // res.send("Hello from API");
  response.json({
    name: "Onkar Kulkarni",
    role: "Full Stack Developer",
  });
});

// 1.Query Parameter
router.get("/user", (req, res) => {
  if (req.query.name) {
    res.json({
      name: req.query.name,
    });
  } else {
    res.send("Name is not provide...!");
  }
});

// 2. Route Parameter

router.get("/user/:id", (req, res) => {
  if (req.params.id) {
    res.json({
      id: req.params.id,
    });
  } else {
    res.send("Id is invalid");
  }
});
// /user/:id     → req.params.id
// /user/:age    → req.params.age
// /user/:name   → req.params.name

// 3. HTTP Status Codes

router.get("/status", (req, res) => {
  if (req.query.name) {
    res.status(200).json({
      message: "Request successful",
      name: req.query.name,
    });
  } else {
    res.status(400).json({
      message: "Request is invalid",
    });
  }
});
// router.get() → creates a GET API
// "/" → API route/path
// req → request coming from client
// res → response we send back to client

// -----------------------------------------------------------
// const express = require("express");

// const abc = express.Router();

// abc.get("/", (req, res) => {
//   res.send("Hello from API");
// });

// module.exports = abc;

// Post api
router.post("/user", (req, res) => {
  console.log(req.body);

  // Name validation
  if (!req.body.name || !req.body.name.trim()) {
    return res.status(400).json({
      message: "Name is required",
    });
  }

  // Role validation
  if (!req.body.role || !req.body.role.trim()) {
    return res.status(400).json({
      message: "Role is required",
    });
  }

  // Age validation
  if (typeof req.body.age !== "number") {
    return res.status(400).json({
      message: "Age must be a number",
    });
  }

  // Email validation
  if (!req.body.email || !req.body.email.includes("@")) {
    return res.status(400).json({
      message: "Valid email is required",
    });
  }

  // Success response
  res.status(201).json({
    message: "User created Successfully...!",
    data: req.body,
  });
});

// Put API

router.put("/user/:id", (req, res) => {
  res.json({
    id: req.params.id,
    data: req.body,
  });
});

// req.params → URL values
// req.query  → ? values
// req.body   → request data

// /users/id → Treats id as a fixed word.

// /users/:id → Accepts an actual ID from the URL.

router.patch("/user/:id", (req, res) => {
  //res.send(req.params.id);              --only one res at Time
  res.json({
    id: req.params.id,
    data: req.body,
  });
});

// Delete API
router.delete("/user/:id", (req, res) => {
  res.json({
    message: "User deleted",
    id: req.params.id,
  });
});
module.exports = router;
