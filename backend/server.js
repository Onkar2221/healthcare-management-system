const express = require("express");
const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");
const notFoundMiddleware = require("./middleware/notFoundMiddleware");

const app = express();

app.use(express.json());
//"Express, whenever a client sends JSON data to my server, understand/read that JSON data."

app.use("/api", userRoutes);

app.use(notFoundMiddleware); // Handle unknown routes
app.use(errorMiddleware); //Centralized error handling middleware

connectDB();
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// Mongoose = Node.js library that helps our Express application communicate with MongoDB and define schemas/models.
