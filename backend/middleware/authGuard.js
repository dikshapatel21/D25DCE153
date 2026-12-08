const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

const authGuard = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new AppError(401, "Authentication token required"));
  }

  try {
    const { id, role } = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    req.user = { id, role };
    next();
  } catch {
    next(new AppError(401, "Invalid or expired token"));
  }
};

module.exports = authGuard;
