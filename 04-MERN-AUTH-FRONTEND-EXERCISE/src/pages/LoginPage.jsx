
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/validators";

const LoginPage = () => {
    const { login, authMessage, clearAuthMessage } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        clearAuthMessage();

        const emailError = validateEmail(formData.email);

        if (emailError) return setError(emailError);
        if (!formData.password.trim()) return setError("Password is required");

        try {
            setLoading(true);
            await login(formData);
            navigate("/dashboard", { replace: true });
        } catch (err) {
            if (!err.response) {
                setError("Cannot reach the server. Please try again.");
            } else {
                setError(err.response.data?.message || "Login failed");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Login</h2>
            {location.state?.message && (
                <p style={{ color: "green" }}>{location.state.message}</p>
            )}
            {authMessage && (
                <p style={{ color: "red" }}>{authMessage}</p>
            )}
            <form onSubmit={handleSubmit}>
                <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button type="submit" disabled={loading}>
                    {loading ? "Please wait..." : "Login"}
                </button>
            </form>
            <p>Don't have an account? <Link to="/register">Register</Link></p>
        </div>
    );
};

export default LoginPage;
