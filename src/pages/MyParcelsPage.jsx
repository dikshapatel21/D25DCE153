import { useState } from "react";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {

  const [parcels, setParcels] = useState([
    {
      trackingId: "SP101",
      destinationCity: "Ahmedabad",
      weightKg: 2,
      serviceType: "express",
      status: "booked",
      charge: 200
    },
    {
      trackingId: "SP102",
      destinationCity: "Mumbai",
      weightKg: 5,
      serviceType: "standard",
      status: "in-transit",
      charge: 250
    }
  ]);

  const cancelParcel = (id) => {
    setParcels(
      parcels.map((parcel) =>
        parcel.trackingId === id
          ? { ...parcel, status: "cancelled" }
          : parcel
      )
    );
  };

  return (
  <main className="parcels-page">

    <div className="parcels-header">
      <h2>My Parcels</h2>
      <p>Track and manage all your parcel deliveries.</p>
    </div>

    <div className="parcel-list">

      {parcels.map((parcel) => (
        <ParcelCard
          key={parcel.trackingId}
          {...parcel}
          onCancel={cancelParcel}
        />
      ))}

    </div>

  </main>
);
}

export default MyParcelsPage;