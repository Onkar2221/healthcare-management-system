const mongoose = require("mongoose"); // Import Mongoose

const userSchema = new mongoose.Schema({
  // Create the Schema
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },

  age: {
    type: Number,
    min: 0,
  },

  role: {
    type: String,
    enum: ["admin", "doctor", "patient", "staff"], // enum — only the listed roles are allowed.
    default: "patient", // if we don't provide a role,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;

// Here, "User" is the model name.
// Mongoose automatically converts this model name into a collection name:  User → users
// mongoose.model() creates a Mongoose Model.
// userSchema defines the structure and validation rules for the documents.
// User is the JavaScript variable that stores the created model.
