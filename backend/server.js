
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Temporary parcel data
let parcels = [
  {
    _id: "101",
    trackingId: "SP100101",
    senderName: "Rahul Patel",
    receiverName: "Amit Shah",
    receiverAddress: "Ahmedabad, Gujarat",
    status: "booked",
    createdAt: new Date().toISOString(),
    customerId: "customer1"
  },
  {
    _id: "102",
    trackingId: "SP100102",
    senderName: "Rahul Patel",
    receiverName: "Neha Shah",
    receiverAddress: "Vadodara, Gujarat",
    status: "in-transit",
    createdAt: new Date().toISOString(),
    customerId: "customer1"
  }
];

// Demo login accounts
const users = [
  {
    id: "customer1",
    email: "customer@example.com",
    password: "123456",
    role: "customer"
  },
  {
    id: "agent1",
    email: "agent@example.com",
    password: "123456",
    role: "agent"
  }
];

// Generate JWT token
function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication token required"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}

// Login API
app.post("/api/v1/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  const token = generateToken(user);

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  });
});

// GET customer's parcels
app.get(
  "/api/v1/parcels/my",
  authenticateToken,
  (req, res) => {
    const customerParcels = parcels.filter(
      (parcel) => parcel.customerId === req.user.id
    );

    res.json({
      success: true,
      parcels: customerParcels
    });
  }
);

// POST create a new parcel

app.post(
  "/api/v1/parcels",
  authenticateToken,
  (req, res) => {

    const {
      originHub,
      destinationCity,
      weightKg,
      serviceType,
      charge
    } = req.body;

    if (
      !originHub ||
      !destinationCity ||
      !weightKg ||
      !serviceType
    ) {
      return res.status(400).json({
        message: "Please provide all required details"
      });
    }

    const newParcel = {
      _id: Date.now().toString(),
      trackingId: "SP" + Date.now(),
      originHub,
      destinationCity,
      weightKg: Number(weightKg),
      serviceType,
      charge: Number(charge),
      status: "booked",
      createdAt: new Date().toISOString(),
      customerId: req.user.id
    };

    parcels.push(newParcel);

    res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel: newParcel,
      trackingId: newParcel.trackingId
    });
  }
);

// PATCH cancel a parcel
app.patch(
  "/api/v1/parcels/:id/cancel",
  authenticateToken,
  (req, res) => {
    const parcel = parcels.find(
      (item) =>
        item._id === req.params.id &&
        item.customerId === req.user.id
    );

    if (!parcel) {
      return res.status(404).json({
        message: "Parcel not found"
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";

    res.json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });
  }
);

// Home route
app.get("/", (req, res) => {
  res.send("SwiftParcel Express API is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SwiftParcel backend running on port ${PORT}`);
});
