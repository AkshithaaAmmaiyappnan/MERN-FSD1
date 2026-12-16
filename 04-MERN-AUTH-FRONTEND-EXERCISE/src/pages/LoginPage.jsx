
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
        <main className="auth-page">
            <section className="auth-card">
                <div className="auth-header">
                    <span className="auth-label">WELCOME BACK</span>
                    <h1>Login to Your Account</h1>
                    <p>Enter your details to continue.</p>
                </div>

                {location.state?.message && (
                    <p className="auth-success">{location.state.message}</p>
                )}

                {authMessage && (
                    <p className="auth-error">{authMessage}</p>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <p className="auth-error" role="alert">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Please wait..." : "Login"}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </section>
        </main>
    );
};

export default LoginPage;
