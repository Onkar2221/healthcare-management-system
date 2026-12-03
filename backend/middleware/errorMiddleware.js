const errorMiddleware = (err, req, res, next) => {
  // Default error response
  let statusCode = 500;
  let message = "Internal server error";

  // Duplicate email error
  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  }

  // Mongoose validation error
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
  }

  // Invalid MongoDB ID or data type
  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid data provided";
  }

  // Send the error response
  res.status(statusCode).json({
    message: message,
    error: err.message,
  });
};

module.exports = errorMiddleware;
