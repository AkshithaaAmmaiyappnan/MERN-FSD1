
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const DashboardPage = () => {
    const { user, logout, reloadProfile } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    const handleReloadProfile = async () => {
        setMessage("");
        setLoading(true);

        try {
            await reloadProfile();
            setMessage("Profile refreshed successfully.");
        } catch (error) {
            if (!error.response) {
                setMessage("Cannot reach the server. Please try again.");
            } else {
                setMessage(error.response.data?.message || "Unable to reload profile.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>{user?.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
            <h2>Welcome, {user?.name}!</h2>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Age:</strong> {user?.age}</p>
            <p><strong>Role:</strong> {user?.role}</p>

            {message && <p>{message}</p>}

            <button onClick={handleReloadProfile} disabled={loading}>
                {loading ? "Please wait..." : "Reload Profile"}
            </button>

            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default DashboardPage;
