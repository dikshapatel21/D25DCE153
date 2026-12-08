
import { useState } from "react";

function BookParcelPage() {

  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  // Calculate parcel charge
  const calculateCharge = (weight, service) => {
    const rate = service === "express" ? 100 : 50;
    return Number(weight) * rate;
  };

  // Derived value: calculated during render
  const estimate = weightKg
    ? calculateCharge(weightKg, serviceType)
    : 0;

  // Handle booking
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Parcel Booked Successfully!\n\n` +
      `Origin: ${originHub}\n` +
      `Destination: ${destinationCity}\n` +
      `Weight: ${weightKg} KG\n` +
      `Service: ${serviceType}\n` +
      `Estimated Charge: ₹${estimate}`
    );

    setOriginHub("");
    setDestinationCity("");
    setWeightKg("");
    setServiceType("standard");
  };

  return (
    <main className="page-container">

      <div className="booking-header">
        <span className="express">SWIFTPARCEL DELIVERY</span>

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

        <button type="submit" className="booking-btn">
          Book Parcel →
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
