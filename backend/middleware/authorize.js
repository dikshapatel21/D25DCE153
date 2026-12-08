const AppError = require("../utils/AppError");

// Use after authGuard, e.g. authorize("agent")
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError(403, "You are not allowed to perform this action"));
  }
  next();
};

module.exports = authorize;
