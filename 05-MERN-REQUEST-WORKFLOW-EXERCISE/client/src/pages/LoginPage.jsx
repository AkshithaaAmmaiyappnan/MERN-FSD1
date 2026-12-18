
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validators";
import Message from "../components/Message";

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    const notice = location.state?.message;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const validationErrors = validateLogin(formData);

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);
        setLoading(true);

        try {
            await login({
                email: formData.email.trim(),
                password: formData.password
            });

            navigate("/dashboard", { replace: true });
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                (error.response
                    ? "Login failed. Please try again."
                    : "Cannot reach the server. Please try again.")
            );
            setErrors(error.response?.data?.errors || []);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h2>Login</h2>

            {notice && <Message message={notice} type="success" />}
            <Message message={message} errors={errors} />

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Please wait..." : "Login"}
                </button>
            </form>

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
};

export default LoginPage;
