
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { customer, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="brand">SwiftParcel</Link>

            <div className="nav-links">
                {customer && (
                    <>
                        <Link to="/book">Book Parcel</Link>
                        <Link to="/my-parcels">My Parcels</Link>
                        {customer.role === "agent" && (
                            <Link to="/agent">Agent Panel</Link>
                        )}
                        <button onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
