
function ParcelCard({
    trackingId,
    destinationCity,
    weightKg,
    serviceType,
    status,
    charge,
    onCancel
}) {
    const statusColors = {
        booked: "#2563eb",
        "in-transit": "#d97706",
        "out-for-delivery": "#7c3aed",
        delivered: "#16a34a",
        cancelled: "#dc2626"
    };

    return (
        <div className="parcel-card">
            <div className="card-top">
                <h3>{trackingId}</h3>
                <span
                    className="status-pill"
                    style={{ backgroundColor: statusColors[status] || "#64748b" }}
                >
                    {status}
                </span>
            </div>

            <p><strong>Destination:</strong> {destinationCity}</p>
            <p><strong>Weight:</strong> {weightKg} kg</p>
            <p><strong>Service:</strong> {serviceType}</p>

            {serviceType === "express" && (
                <span className="express-tag">EXPRESS</span>
            )}

            <h3>₹{charge}</h3>

            {status === "booked" && (
                <button
                    className="danger-btn"
                    onClick={() => onCancel(trackingId)}
                >
                    Cancel Parcel
                </button>
            )}
        </div>
    );
}

export default ParcelCard;
