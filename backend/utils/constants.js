const SERVICE_RATES = { standard: 50, express: 100 }; // rupees per kg
const SERVICE_TYPES = Object.keys(SERVICE_RATES);

// Order in which an agent moves a parcel forward
const STATUS_FLOW = ["booked", "in-transit", "out-for-delivery", "delivered"];
const PARCEL_STATUSES = [...STATUS_FLOW, "cancelled"];

module.exports = { SERVICE_RATES, SERVICE_TYPES, STATUS_FLOW, PARCEL_STATUSES };
