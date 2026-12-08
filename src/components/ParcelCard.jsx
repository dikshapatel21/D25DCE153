
function ParcelCard({
  _id,
  trackingId,
  destinationCity,
  receiverAddress,
  weightKg,
  serviceType,
  status,
  charge,
  receiverName,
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

      <p>
        Receiver: {receiverName || "Not available"}
      </p>

      <p>
        Destination: {
          destinationCity || receiverAddress || "Not available"
        }
      </p>

      {weightKg !== undefined && (
        <p>Weight: {weightKg} kg</p>
      )}

      {serviceType && (
        <p>Service: {serviceType}</p>
      )}

      {charge !== undefined && (
        <p>Charge: ₹{charge}</p>
      )}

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
        <button onClick={() => onCancel(_id)}>
          Cancel
        </button>
      )}

    </div>
  );
}

export default ParcelCard;
