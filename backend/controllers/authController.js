const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.register = async (req, res) => {
  // "role" is deliberately not read from the body
  const { name, email, password } = req.body || {};

  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    throw new AppError(400, "A valid email is required");
  }
  if (typeof password !== "string" || password.length < 6 || Buffer.byteLength(password) > 72) {
    throw new AppError(400, "Password must be 6 to 72 characters");
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (await User.exists({ email: normalizedEmail })) {
    throw new AppError(409, "Email is already registered");
  }

  const user = await User.create({
    name: typeof name === "string" ? name : undefined,
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(password, 10),
    role: "customer"
  });

  res.status(201).json({ success: true, message: "Registration successful", user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    throw new AppError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError(401, "Invalid email or password");
  }

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1h"
  });

  // toJSON on the model removes passwordHash
  res.json({ success: true, message: "Login successful", token, user });
};
