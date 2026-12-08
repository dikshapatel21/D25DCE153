function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel
}) {

  const colors = {
    booked: "blue",
    "in-transit": "orange",
    "out-for-delivery": "purple",
    delivered: "green",
    cancelled: "grey"
  };

  return (
    <div className="parcel-card">

      <h3>Tracking ID: {trackingId}</h3>

      <p>Destination: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>Service: {serviceType}</p>
      <p>Charge: ₹{charge}</p>

      {serviceType === "express" && (
        <span className="express">EXPRESS</span>
      )}

      <p>
        Status:
        <span
          style={{
            backgroundColor: colors[status] || "grey",
            color: "white",
            padding: "5px 10px",
            borderRadius: "15px",
            marginLeft: "8px"
          }}
        >
          {status}
        </span>
      </p>

      {status === "booked" && (
        <button onClick={() => onCancel(trackingId)}>
          Cancel
        </button>
      )}

    </div>
  );
}

export default ParcelCard;