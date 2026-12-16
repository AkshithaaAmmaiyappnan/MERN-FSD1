
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateName, validateEmail, validatePassword, validateAge } from "../utils/validators";

const RegisterPage = () => {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: ""
    });
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors([]);

        const validationErrors = [
            validateName(formData.name),
            validateEmail(formData.email),
            validatePassword(formData.password),
            validateAge(formData.age)
        ].filter(Boolean);

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setLoading(true);
            await register({ ...formData, age: Number(formData.age) });
            navigate("/login", {
                state: { message: "Registration successful. Please log in." }
            });
        } catch (err) {
            if (!err.response) {
                setErrors(["Cannot reach the server. Please try again."]);
            } else {
                const message = err.response.data?.message || "Registration failed";
                const backendErrors = err.response.data?.errors || [];
                setErrors([
                    message,
                    ...backendErrors.map(item =>
                        typeof item === "string" ? item : item.message
                    ).filter(Boolean)
                ]);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="auth-header">
                    <span className="auth-label">GET STARTED</span>
                    <h1>Create Your Account</h1>
                    <p>Fill in your details to register.</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="age">Age</label>
                        <input
                            id="age"
                            name="age"
                            type="number"
                            placeholder="Enter your age"
                            value={formData.age}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {errors.length > 0 && (
                        <div className="auth-error" role="alert">
                            {errors.map((error, index) => (
                                <p key={index}>{error}</p>
                            ))}
                        </div>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Please wait..." : "Create Account"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </section>
        </main>
    );
};

export default RegisterPage;
