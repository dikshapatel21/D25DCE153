// Global error handler (registered last). Never sends a stack trace.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || err.status || 500;
  let message = err.message;

  if (err.type === "entity.parse.failed") {
    message = "Malformed JSON in request body";
  } else if (err.name === "ValidationError" || err.name === "CastError") {
    status = 400;
    message = "Invalid request data";
  } else if (err.code === 11000) {
    status = 409;
    message = "Resource already exists";
  }

  if (status >= 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(status).json({ success: false, message });
};

module.exports = errorHandler;
