
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

function BookParcel() {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [hubs, setHubs] = useState([]);
    const [originHubId, setOriginHubId] = useState("");
    const [destinationCity, setDestinationCity] = useState("");
    const [weightKg, setWeightKg] = useState("");
    const [serviceType, setServiceType] = useState("standard");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        apiRequest("/hubs")
            .then(data => setHubs(data.hubs.filter(h => h.isOperational)))
            .catch(err => setError(err.message));
    }, []);

    const weight = Number(weightKg);
    const validWeight = Number.isFinite(weight) && weight >= 0.1 && weight <= 30;
    const estimate = validWeight
        ? Math.round((50 + 20 * weight) * (serviceType === "express" ? 1.5 : 1))
        : 0;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            const data = await apiRequest("/parcels", {
                method: "POST",
                body: JSON.stringify({
                    originHubId,
                    destinationCity,
                    weightKg: weight,
                    serviceType
                })
            }, token);

            setMessage(`Booking successful! Tracking ID: ${data.trackingId}`);
            setOriginHubId("");
            setDestinationCity("");
            setWeightKg("");
            setServiceType("standard");
        } catch (err) {
            if (err.message.toLowerCase().includes("token")) {
                navigate("/");
            }
            setError(err.message);
        }
    };

    return (
        <div className="page">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1>Book a Parcel</h1>

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <label>Origin Hub</label>
                <select
                    value={originHubId}
                    onChange={e => setOriginHubId(e.target.value)}
                    required
                >
                    <option value="">Select origin hub</option>
                    {hubs.map(hub => (
                        <option key={hub._id} value={hub._id}>
                            {hub.name} - {hub.city}
                        </option>
                    ))}
                </select>

                <label>Destination City</label>
                <input
                    value={destinationCity}
                    onChange={e => setDestinationCity(e.target.value)}
                    placeholder="Enter destination city"
                    required
                />

                <label>Weight (kg)</label>
                <input
                    type="number"
                    min="0.1"
                    max="30"
                    step="0.1"
                    value={weightKg}
                    onChange={e => setWeightKg(e.target.value)}
                    required
                />

                <label>Service Type</label>
                <select
                    value={serviceType}
                    onChange={e => setServiceType(e.target.value)}
                >
                    <option value="standard">Standard</option>
                    <option value="express">Express</option>
                </select>

                <div className="estimate">
                    Estimated Charge: ₹{estimate}
                </div>

                <button type="submit" disabled={!validWeight || !originHubId}>
                    Book Parcel
                </button>
            </form>
        </div>
    );
}

export default BookParcel;
