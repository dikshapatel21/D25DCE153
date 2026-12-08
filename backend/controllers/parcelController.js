const crypto = require("crypto");
const mongoose = require("mongoose");
const Parcel = require("../models/Parcel");
const AppError = require("../utils/AppError");
const { SERVICE_RATES, STATUS_FLOW } = require("../utils/constants");

const findParcel = async (id) => {
  const parcel = mongoose.isValidObjectId(id) ? await Parcel.findById(id) : null;
  if (!parcel) throw new AppError(404, "Parcel not found");
  return parcel;
};

// Change status only if nobody else changed it in the meantime
const changeStatus = async (parcel, nextStatus) => {
  const updated = await Parcel.findOneAndUpdate(
    { _id: parcel._id, status: parcel.status },
    { status: nextStatus },
    { new: true }
  );
  if (!updated) throw new AppError(409, "Parcel status has changed, please retry");
  return updated;
};

exports.bookParcel = async (req, res) => {
  const { originHub, destinationCity, weightKg, serviceType } = req.body;

  // Only these fields are taken from the client; the rest is set by the server
  const parcel = await Parcel.create({
    trackingId: "SP" + crypto.randomBytes(5).toString("hex").toUpperCase(),
    customerId: req.user.id,
    originHub: typeof originHub === "string" ? originHub : undefined,
    destinationCity,
    weightKg,
    serviceType,
    charge: Math.round(weightKg * SERVICE_RATES[serviceType] * 100) / 100
  });

  res.status(201).json({
    success: true,
    message: "Parcel booked successfully",
    trackingId: parcel.trackingId,
    parcel
  });
};

exports.myParcels = async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, parcels });
};

exports.cancelParcel = async (req, res) => {
  const parcel = await findParcel(req.params.id);

  if (parcel.customerId.toString() !== req.user.id) {
    throw new AppError(403, "You can cancel only your own parcel");
  }
  if (parcel.status !== "booked") {
    throw new AppError(409, "Only booked parcels can be cancelled");
  }

  res.json({
    success: true,
    message: "Parcel cancelled successfully",
    parcel: await changeStatus(parcel, "cancelled")
  });
};

exports.advanceStatus = async (req, res) => {
  const parcel = await findParcel(req.params.id);
  const index = STATUS_FLOW.indexOf(parcel.status);

  if (index === -1 || index === STATUS_FLOW.length - 1) {
    throw new AppError(409, `A ${parcel.status} parcel cannot be moved further`);
  }

  res.json({ success: true, parcel: await changeStatus(parcel, STATUS_FLOW[index + 1]) });
};
