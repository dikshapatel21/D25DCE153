const mongoose = require("mongoose");
const { SERVICE_TYPES, PARCEL_STATUSES } = require("../utils/constants");

const parcelSchema = new mongoose.Schema(
  {
    trackingId: { type: String, required: true, unique: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    originHub: { type: String, trim: true },
    destinationCity: { type: String, required: true, trim: true },
    weightKg: { type: Number, required: true, min: [0.1, "weightKg must be at least 0.1"] },
    serviceType: { type: String, required: true, enum: SERVICE_TYPES },
    charge: { type: Number, required: true },
    status: { type: String, enum: PARCEL_STATUSES, default: "booked" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Parcel", parcelSchema);
