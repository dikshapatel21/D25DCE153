
import "./AgentPanel.css";

function AgentPanel() {
  return (
    <div className="agent-page">

      <div className="agent-header">
        <div>
          <h1>Agent Dashboard</h1>
          <p>Welcome to SwiftParcel Agent Panel.</p>
          <span>Manage parcel deliveries here.</span>
        </div>

        <div className="agent-profile">
          <div className="agent-avatar">A</div>
          <div>
            <h3>Delivery Agent</h3>
            <p>SwiftParcel Team</p>
          </div>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="agent-stats">

        <div className="agent-stat-card">
          <div className="stat-icon purple">📦</div>
          <div>
            <p>Total Parcels</p>
            <h2>25</h2>
          </div>
        </div>

        <div className="agent-stat-card">
          <div className="stat-icon orange">🚚</div>
          <div>
            <p>In Transit</p>
            <h2>10</h2>
          </div>
        </div>

        <div className="agent-stat-card">
          <div className="stat-icon blue">📍</div>
          <div>
            <p>Out for Delivery</p>
            <h2>8</h2>
          </div>
        </div>

        <div className="agent-stat-card">
          <div className="stat-icon green">✅</div>
          <div>
            <p>Delivered</p>
            <h2>7</h2>
          </div>
        </div>

      </div>

      {/* Main Dashboard Content */}
      <div className="agent-content">

        <div className="agent-section">
          <h2>Delivery Management</h2>
          <p>
            Manage parcel deliveries and monitor shipment progress
            from one place.
          </p>

          <div className="agent-empty">
            <div className="empty-icon">📦</div>
            <h3>No assigned deliveries yet</h3>
            <p>
              Assigned parcels will appear here when they become available.
            </p>
          </div>
        </div>

        <div className="agent-section agent-quick-section">
          <h2>Quick Information</h2>

          <div className="quick-info">
            <span>Account Status</span>
            <strong className="status-active">Active</strong>
          </div>

          <div className="quick-info">
            <span>Role</span>
            <strong>Delivery Agent</strong>
          </div>

          <div className="quick-info">
            <span>Platform</span>
            <strong>SwiftParcel</strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AgentPanel;
