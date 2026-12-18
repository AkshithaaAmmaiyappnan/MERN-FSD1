
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getMyRequests, getAllRequests } from "../api/requestApi";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import Loading from "../components/Loading";

const RequestsPage = () => {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);
    const [filter, setFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const isAdmin = user?.role === "ADMIN";

    useEffect(() => {
        const fetchRequests = async () => {
            setLoading(true);
            setMessage("");

            try {
                const response = isAdmin
                    ? await getAllRequests()
                    : await getMyRequests();

                setRequests(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    (error.response
                        ? "Unable to fetch requests."
                        : "Cannot reach the server. Please try again.")
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, [isAdmin]);

    const statuses = isAdmin
        ? ["ALL", "PENDING", "APPROVED", "REJECTED", "CANCELLED"]
        : ["ALL", "DRAFT", "PENDING", "APPROVED", "REJECTED", "CANCELLED"];

    const filteredRequests = filter === "ALL"
        ? requests
        : requests.filter(request => request.status === filter);

    if (loading) return <Loading message="Loading requests..." />;

    return (
        <div className="requests-container">
            <h1>{isAdmin ? "All Requests" : "My Requests"}</h1>

            <Message message={message} />

            <div className="requests-actions">
                {!isAdmin && (
                    <Link to="/requests/new">New Loan Request</Link>
                )}

                <Link to="/dashboard">Dashboard</Link>
            </div>

            <div className="filter-container">
                <label htmlFor="status-filter">Filter by status:</label>
                <select
                    id="status-filter"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    {statuses.map(status => (
                        <option key={status} value={status}>
                            {status === "ALL" ? "All" : status}
                        </option>
                    ))}
                </select>
            </div>

            {filteredRequests.length === 0 ? (
                <p>No requests yet.</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                {isAdmin && <th>Customer</th>}
                                <th>Loan Type</th>
                                <th>Amount</th>
                                <th>Tenure</th>
                                <th>Status</th>
                                <th>Created Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredRequests.map(request => (
                                <tr key={request._id}>
                                    {isAdmin && (
                                        <td>
                                            {request.user?.name}
                                            <br />
                                            {request.user?.email}
                                        </td>
                                    )}

                                    <td>
                                        <Link to={`/requests/${request._id}`}>
                                            {request.loanType}
                                        </Link>
                                    </td>

                                    <td>
                                        ₹{Number(request.amount).toLocaleString("en-IN")}
                                    </td>

                                    <td>{request.tenureMonths} months</td>

                                    <td>
                                        <StatusBadge status={request.status} />
                                    </td>

                                    <td>
                                        {new Date(request.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RequestsPage;
