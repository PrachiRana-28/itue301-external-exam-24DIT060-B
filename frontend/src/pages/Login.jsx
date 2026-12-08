
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { login, token } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/book");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (token) {
        return (
            <div className="page">
                <h2>You are already logged in.</h2>
                <button onClick={() => navigate("/book")}>Continue</button>
            </div>
        );
    }

    return (
        <div className="login-container">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1>SwiftParcel</h1>
                <p>Login to your courier account</p>

                {error && <p className="error">{error}</p>}

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;
