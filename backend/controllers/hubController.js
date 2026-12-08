const mongoose = require("mongoose");
const Hub = require("../models/Hub");
const AppError = require("../utils/AppError");

exports.listHubs = async (req, res) => {
  // Caching will be added in Task 5
  const hubs = await Hub.find().sort({ name: 1 }).lean();
  res.json({ success: true, hubs });
};

exports.toggleHub = async (req, res) => {
  const { id } = req.params;

  // Update pipeline flips the value in a single atomic operation
  const hub = mongoose.isValidObjectId(id)
    ? await Hub.findByIdAndUpdate(
        id,
        [{ $set: { isOperational: { $not: "$isOperational" } } }],
        { new: true }
      )
    : null;

  if (!hub) throw new AppError(404, "Hub not found");

  // Cache invalidation will be added in Task 5
  res.json({ success: true, hub });
};
