const AppError = require("../utils/AppError");
const { SERVICE_TYPES } = require("../utils/constants");

// Runs before the controller, so invalid requests never reach the database
const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body || {};

  if (typeof destinationCity !== "string" || !destinationCity.trim()) {
    return next(new AppError(400, "destinationCity is required"));
  }

  if (typeof weightKg !== "number" || !Number.isFinite(weightKg) || weightKg < 0.1) {
    return next(new AppError(400, "weightKg must be a number of at least 0.1"));
  }

  if (!SERVICE_TYPES.includes(serviceType)) {
    return next(new AppError(400, `serviceType must be one of: ${SERVICE_TYPES.join(", ")}`));
  }

  next();
};

module.exports = validateParcel;
