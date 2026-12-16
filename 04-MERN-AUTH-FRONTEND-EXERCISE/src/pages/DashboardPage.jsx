
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const DashboardPage = () => {
    const { user, logout, reloadProfile } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await logout();
        } finally {
            navigate("/login", { replace: true });
        }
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
        <main className="dashboard-page">
            <section className="dashboard-card">
                <div className="dashboard-header">
                    <div>
                        <span className="dashboard-label">ACCOUNT OVERVIEW</span>
                        <h1>{user?.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
                        <p>Welcome back, {user?.name}!</p>
                    </div>
                    <div className="profile-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                </div>

                <div className="profile-section">
                    <h2>Profile Information</h2>

                    <div className="profile-details">
                        <div className="profile-item">
                            <span>Full Name</span>
                            <strong>{user?.name}</strong>
                        </div>
                        <div className="profile-item">
                            <span>Email Address</span>
                            <strong>{user?.email}</strong>
                        </div>
                        <div className="profile-item">
                            <span>Age</span>
                            <strong>{user?.age}</strong>
                        </div>
                        <div className="profile-item">
                            <span>Account Role</span>
                            <strong className="role-badge">{user?.role}</strong>
                        </div>
                    </div>
                </div>

                {message && (
                    <p className="dashboard-message" role="status">{message}</p>
                )}

                <div className="dashboard-actions">
                    <button
                        className="refresh-button"
                        onClick={handleReloadProfile}
                        disabled={loading || loggingOut}
                    >
                        {loading ? "Refreshing..." : "Reload Profile"}
                    </button>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                </div>

                <p className="dashboard-footer">Your account information is securely protected.</p>
            </section>
        </main>
    );
};

export default DashboardPage;
