
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { AuthContext } from "../context/AuthContext";

function MyParcelsPage() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Required states
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Status filter
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch parcels from backend
  useEffect(() => {
    const fetchParcels = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/v1/parcels/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // Handle unauthorized request
        if (response.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch parcels");
        }

        const data = await response.json();

        setParcels(data.parcels || []);

      } catch (err) {
        console.error("Error fetching parcels:", err);

        setError(
          "Unable to load your parcels. Please try again."
        );

      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchParcels();
    } else {
      logout();
      navigate("/", { replace: true });
      setLoading(false);
    }

  }, [token, logout, navigate]);

  // Cancel parcel using PATCH API
  const cancelParcel = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/parcels/${id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Handle unauthorized request
      if (response.status === 401) {
        logout();
        navigate("/", { replace: true });
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Cancellation failed"
        );
      }

      // Update only the cancelled parcel
      const updatedParcel = data.parcel;

      setParcels((previousParcels) =>
        previousParcels.map((parcel) =>
          parcel._id === updatedParcel._id
            ? updatedParcel
            : parcel
        )
      );

    } catch (err) {
      console.error("Cancellation error:", err);
      alert(err.message || "Unable to cancel parcel");
    }
  };

  // Filter already fetched parcels
  const filteredParcels =
    statusFilter === "All"
      ? parcels
      : parcels.filter(
          (parcel) => parcel.status === statusFilter
        );

  return (
    <main className="parcels-page">

      <div className="parcels-header">
        <h2>My Parcels</h2>
        <p>Track and manage all your parcel deliveries.</p>
      </div>

      {/* Status Filter */}
      <div className="filter-container">
        <label htmlFor="statusFilter">
          Filter by Status:
        </label>

        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="booked">Booked</option>
          <option value="in-transit">In Transit</option>
          <option value="out-for-delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Loading */}
      {loading && <p>Loading parcels...</p>}

      {/* Error */}
      {!loading && error && (
        <p className="error-message">{error}</p>
      )}

      {/* Parcel List */}
      {!loading && !error && (
        <div className="parcel-list">

          {filteredParcels.length > 0 ? (
            filteredParcels.map((parcel) => (
              <ParcelCard
                key={parcel._id}
                {...parcel}
                onCancel={cancelParcel}
              />
            ))
          ) : (
            <p>No parcels found.</p>
          )}

        </div>
      )}

    </main>
  );
}

export default MyParcelsPage;
