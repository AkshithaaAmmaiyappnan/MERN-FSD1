
import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";

const DashboardPage = () => {
    const { user, logout, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleRefresh = async () => {
        setLoading(true);
        setMessage("");

        try {
            await refreshUser();
            setMessage("Profile refreshed successfully.");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Cannot reach the server. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">
            <h1>
                {user?.role === "ADMIN"
                    ? "Admin Dashboard"
                    : "Customer Dashboard"}
            </h1>

            <Message message={message} type="success" />

            <div className="profile-card">
                <h2>My Profile</h2>
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Age:</strong> {user?.age}</p>
                <p><strong>Role:</strong> {user?.role}</p>
            </div>

            <div className="dashboard-actions">
                <Link to="/requests">View Requests</Link>

                {user?.role === "USER" && (
                    <Link to="/requests/new">New Loan Request</Link>
                )}

                <button onClick={handleRefresh} disabled={loading}>
                    {loading ? "Reloading..." : "Reload Profile"}
                </button>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    );
};

export default DashboardPage;

