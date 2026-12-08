
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

function AgentPanel() {
    const { token } = useAuth();
    const [hubs, setHubs] = useState([]);
    const [error, setError] = useState("");

    const loadHubs = async () => {
        try {
            const data = await apiRequest("/hubs");
            setHubs(data.hubs);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadHubs();
    }, []);

    const toggleHub = async (id) => {
        try {
            await apiRequest(`/hubs/${id}`, {
                method: "PATCH"
            }, token);

            await loadHubs();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="page">
            <h1>Agent Panel</h1>
            {error && <p className="error">{error}</p>}

            <div className="parcel-grid">
                {hubs.map(hub => (
                    <div className="parcel-card" key={hub._id}>
                        <h3>{hub.name}</h3>
                        <p>City: {hub.city}</p>
                        <p>Pincode: {hub.pincode}</p>
                        <p>
                            Status: {hub.isOperational ? "Operational" : "Inactive"}
                        </p>
                        <button onClick={() => toggleHub(hub._id)}>
                            Toggle Hub Status
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AgentPanel;
