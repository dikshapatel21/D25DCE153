
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function BookParcelPage() {

  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [trackingId, setTrackingId] = useState("");

  // Calculate parcel charge
  const calculateCharge = (weight, service) => {
    const rate = service === "express" ? 100 : 50;
    return Number(weight) * rate;
  };

  const estimate = weightKg
    ? calculateCharge(weightKg, serviceType)
    : 0;

  // Submit booking to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setTrackingId("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/parcels`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            originHub,
            destinationCity,
            weightKg: Number(weightKg),
            serviceType,
            charge: estimate
          })
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        logout();
        navigate("/", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to book parcel"
        );
      }

      // Display server-generated tracking ID
      setTrackingId(data.trackingId);

      // Clear form
      setOriginHub("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-container">

      <div className="booking-header">
        <span className="express">
          SWIFTPARCEL DELIVERY
        </span>

        <h2>Book Your Parcel</h2>

        <p>
          Send your parcels anywhere with fast,
          safe and reliable delivery.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="booking-form">

        <h3>Parcel Information</h3>

        <label>Origin Hub</label>

        <input
          type="text"
          placeholder="Enter pickup location"
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          required
        />

        <label>Destination City</label>

        <input
          type="text"
          placeholder="Enter destination city"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          required
        />

        <label>Parcel Weight (KG)</label>

        <input
          type="number"
          placeholder="Enter parcel weight"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          min="0.1"
          step="0.1"
          required
        />

        <label>Select Delivery Service</label>

        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">
            Standard Delivery
          </option>

          <option value="express">
            Express Delivery
          </option>
        </select>

        <div className="estimated-charge">

          <span>Estimated Delivery Charge</span>

          <h2>₹{estimate.toFixed(2)}</h2>

          <p>
            {serviceType === "express"
              ? "Express delivery selected"
              : "Standard delivery selected"}
          </p>

        </div>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {trackingId && (
          <div className="booking-success">
            <h3>Parcel Booked Successfully!</h3>
            <p>Your Tracking ID:</p>
            <h2>{trackingId}</h2>
          </div>
        )}

        <button
          type="submit"
          className="booking-btn"
          disabled={loading}
        >
          {loading ? "Booking..." : "Book Parcel →"}
        </button>

      </form>

      <div className="booking-footer">
        <p>✓ Safe Delivery</p>
        <p>✓ Fast Service</p>
        <p>✓ Reliable Tracking</p>
      </div>

    </main>
  );
}

export default BookParcelPage;
