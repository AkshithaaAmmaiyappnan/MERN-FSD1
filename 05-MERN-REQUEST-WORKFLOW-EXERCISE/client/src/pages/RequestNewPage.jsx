
import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { createRequest } from "../api/requestApi";
import { validateRequest } from "../utils/validators";
import Message from "../components/Message";

const RequestNewPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        loanType: "",
        amount: "",
        tenureMonths: "",
        purpose: ""
    });

    const [errors, setErrors] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const validationErrors = validateRequest(formData);

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);
        setLoading(true);

        try {
            const response = await createRequest({
                loanType: formData.loanType,
                amount: Number(formData.amount),
                tenureMonths: Number(formData.tenureMonths),
                purpose: formData.purpose.trim()
            });

            navigate(`/requests/${response.data._id}`, {
                state: {
                    message: "Draft saved. Submit it when you are ready."
                }
            });
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                (error.response
                    ? "Unable to create draft."
                    : "Cannot reach the server. Please try again.")
            );
            setErrors(error.response?.data?.errors || []);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="request-form-container">
            <h1>New Loan Request</h1>

            <Message message={message} errors={errors} />

            <form onSubmit={handleSubmit}>
                <label htmlFor="loanType">Loan Type</label>
                <select
                    id="loanType"
                    name="loanType"
                    value={formData.loanType}
                    onChange={handleChange}
                >
                    <option value="">Select Loan Type</option>
                    <option value="HOME">Home Loan</option>
                    <option value="PERSONAL">Personal Loan</option>
                    <option value="EDUCATION">Education Loan</option>
                    <option value="VEHICLE">Vehicle Loan</option>
                </select>

                <label htmlFor="amount">Loan Amount (₹)</label>
                <input
                    id="amount"
                    type="number"
                    name="amount"
                    placeholder="Enter loan amount"
                    value={formData.amount}
                    onChange={handleChange}
                />

                <label htmlFor="tenureMonths">Tenure (Months)</label>
                <input
                    id="tenureMonths"
                    type="number"
                    name="tenureMonths"
                    placeholder="6 to 360 months"
                    value={formData.tenureMonths}
                    onChange={handleChange}
                />

                <label htmlFor="purpose">Purpose</label>
                <textarea
                    id="purpose"
                    name="purpose"
                    placeholder="Describe your loan purpose (10–200 characters)"
                    value={formData.purpose}
                    onChange={handleChange}
                    rows="4"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save as Draft"}
                </button>
            </form>

            <Link to="/requests">Back to Requests</Link>
        </div>
    );
};

export default RequestNewPage;

