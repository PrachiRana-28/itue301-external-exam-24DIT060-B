
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

function MyParcels() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const [parcels, setParcels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("all");

    const fetchParcels = async () => {
        try {
            const data = await apiRequest("/parcels/my", {}, token);
            setParcels(data.parcels);
        } catch (err) {
            setError(err.message);
            if (err.message.toLowerCase().includes("token")) {
                logout();
                navigate("/");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchParcels();
    }, []);

    const handleCancel = async (trackingId) => {
        const parcel = parcels.find(p => p.trackingId === trackingId);
        if (!parcel) return;

        try {
            await apiRequest(`/parcels/${parcel._id}/cancel`, {
                method: "PATCH"
            }, token);

            setParcels(current =>
                current.map(p =>
                    p._id === parcel._id ? { ...p, status: "cancelled" } : p
                )
            );
        } catch (err) {
            setError(err.message);
        }
    };

    const filteredParcels = filter === "all"
        ? parcels
        : parcels.filter(p => p.status === filter);

    if (loading) return <div className="page">Loading parcels...</div>;

    return (
        <div className="page">
            <h1>My Parcels</h1>

            {error && <p className="error">{error}</p>}

            <label>Filter by status</label>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="booked">Booked</option>
                <option value="in-transit">In Transit</option>
                <option value="out-for-delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
            </select>

            <div className="parcel-grid">
                {filteredParcels.length === 0 ? (
                    <p>No parcels found.</p>
                ) : (
                    filteredParcels.map(parcel => (
                        <ParcelCard
                            key={parcel._id}
                            trackingId={parcel.trackingId}
                            destinationCity={parcel.destinationCity}
                            weightKg={parcel.weightKg}
                            serviceType={parcel.serviceType}
                            status={parcel.status}
                            charge={parcel.charge}
                            onCancel={handleCancel}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default MyParcels;
