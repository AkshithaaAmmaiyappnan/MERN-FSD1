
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
                setErrors([message, ...backendErrors.map(item =>
                    typeof item === "string" ? item : item.message
                ).filter(Boolean)]);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required />
                {errors.map((error, index) => (
                    <p key={index} style={{ color: "red" }}>{error}</p>
                ))}
                <button type="submit" disabled={loading}>
                    {loading ? "Please wait..." : "Register"}
                </button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    );
};

export default RegisterPage;
