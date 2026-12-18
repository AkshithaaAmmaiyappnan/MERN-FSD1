
import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import {
    getRequest,
    updateRequest,
    submitRequest,
    discardRequest,
    cancelRequest,
    decideRequest
} from "../api/requestApi";
import { validateRequest, validateDecision } from "../utils/validators";
import StatusBadge from "../components/StatusBadge";
import ConfirmInline from "../components/ConfirmInline";
import Message from "../components/Message";
import Loading from "../components/Loading";

const RequestDetailPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(location.state?.message || "");
    const [errors, setErrors] = useState([]);
    const [messageType, setMessageType] = useState("success");
    const [editing, setEditing] = useState(false);
    const [confirmAction, setConfirmAction] = useState("");
    const [actionRunning, setActionRunning] = useState(false);
    const [remarks, setRemarks] = useState("");
    const [formData, setFormData] = useState({
        loanType: "",
        amount: "",
        tenureMonths: "",
        purpose: ""
    });

    const fetchRequest = useCallback(async () => {
        setLoading(true);

        try {
            const response = await getRequest(id);
            setRequest(response.data);
        } catch (error) {
            setRequest(null);
            setMessage(
                error.response?.data?.message ||
                (error.response
                    ? "Unable to fetch request."
                    : "Cannot reach the server. Please try again.")
            );
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchRequest();
    }, [fetchRequest]);

    const startEditing = () => {
        setFormData({
            loanType: request.loanType,
            amount: String(request.amount),
            tenureMonths: String(request.tenureMonths),
            purpose: request.purpose
        });
        setEditing(true);
        setMessage("");
        setErrors([]);
    };

    const handleEditChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        const validationErrors = validateRequest(formData);

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            setMessage("");
            return;
        }

        setErrors([]);
        setActionRunning(true);

        try {
            const response = await updateRequest(id, {
                loanType: formData.loanType,
                amount: Number(formData.amount),
                tenureMonths: Number(formData.tenureMonths),
                purpose: formData.purpose.trim()
            });

            setMessage(response.message);
            setMessageType("success");
            setEditing(false);
            await fetchRequest();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Cannot reach the server. Please try again."
            );
            setMessageType("error");
            setErrors(error.response?.data?.errors || []);

            if (error.response?.status === 409) {
                await fetchRequest();
                setEditing(false);
            }
        } finally {
            setActionRunning(false);
        }
    };

    const handleAction = async () => {
        const action = confirmAction;
        let response;

        if (!action) return;

        setActionRunning(true);
        setErrors([]);

        try {
            if (action === "submit") {
                response = await submitRequest(id);
            } else if (action === "discard") {
                response = await discardRequest(id);
            } else if (action === "cancel") {
                response = await cancelRequest(id);
            } else if (action === "approve" || action === "reject") {
                const status = action === "approve" ? "APPROVED" : "REJECTED";
                const validationErrors = validateDecision(status, remarks);

                if (validationErrors.length > 0) {
                    setMessage("");
                    setErrors(validationErrors);
                    setActionRunning(false);
                    return;
                }

                response = await decideRequest(id, {
                    status,
                    remarks: remarks.trim()
                });
            }

            if (action === "discard") {
                navigate("/requests", {
                    replace: true,
                    state: { message: "Draft discarded." }
                });
                return;
            }

            setMessage(response.message);
            setMessageType("success");
            setConfirmAction("");
            setRemarks("");
            await fetchRequest();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Cannot reach the server. Please try again."
            );
            setMessageType("error");
            setErrors(error.response?.data?.errors || []);
            setConfirmAction("");

            if (error.response?.status === 409) {
                await fetchRequest();
            }
        } finally {
            setActionRunning(false);
        }
    };

    if (loading) return <Loading message="Loading request details..." />;

    if (!request) {
        return (
            <div className="request-detail-container">
                <Message message={message} errors={errors} />
                <Link to="/requests">Back to Requests</Link>
            </div>
        );
    }

    const isOwner =
        user?.role === "USER" &&
        request.user?._id === user?._id;

    const isAdmin = user?.role === "ADMIN";
    const isDraft = request.status === "DRAFT";
    const isPending = request.status === "PENDING";

    const confirmationMessages = {
        submit: "After submitting you cannot edit. Are you sure?",
        discard: "Are you sure you want to discard this draft?",
        cancel: "Are you sure you want to cancel this request?",
        approve: "Are you sure you want to approve this request?",
        reject: "Are you sure you want to reject this request?"
    };

    return (
        <div className="request-detail-container">
            <h1>Loan Request Details</h1>

            <Message
                message={message}
                errors={errors}
                type={messageType}
            />

            <div className="request-details-card">
                <p>
                    <strong>Request ID:</strong> {request._id}
                </p>

                <p>
                    <strong>Customer:</strong> {request.user?.name}
                </p>

                <p>
                    <strong>Email:</strong> {request.user?.email}
                </p>

                <p>
                    <strong>Loan Type:</strong> {request.loanType}
                </p>

                <p>
                    <strong>Amount:</strong> ₹
                    {Number(request.amount).toLocaleString("en-IN")}
                </p>

                <p>
                    <strong>Tenure:</strong> {request.tenureMonths} months
                </p>

                <p>
                    <strong>Purpose:</strong> {request.purpose}
                </p>

                <p>
                    <strong>Status:</strong> <StatusBadge status={request.status} />
                </p>

                <p>
                    <strong>Submitted At:</strong>{" "}
                    {request.submittedAt
                        ? new Date(request.submittedAt).toLocaleString()
                        : "Not submitted"}
                </p>

                <p>
                    <strong>Reviewed By:</strong>{" "}
                    {request.reviewedBy?.name || "Not reviewed"}
                </p>

                <p>
                    <strong>Reviewed At:</strong>{" "}
                    {request.reviewedAt
                        ? new Date(request.reviewedAt).toLocaleString()
                        : "Not reviewed"}
                </p>

                <p>
                    <strong>Remarks:</strong> {request.remarks || "No remarks"}
                </p>

                <p>
                    <strong>Created At:</strong>{" "}
                    {new Date(request.createdAt).toLocaleString()}
                </p>
            </div>

            {isOwner && isDraft && (
                <div className="request-actions">
                    {!editing ? (
                        <>
                            <button onClick={startEditing}>
                                Edit Draft
                            </button>

                            <button
                                onClick={() => setConfirmAction("submit")}
                                disabled={actionRunning}
                            >
                                Submit Request
                            </button>

                            <button
                                onClick={() => setConfirmAction("discard")}
                                disabled={actionRunning}
                            >
                                Discard Draft
                            </button>
                        </>
                    ) : (
                        <form onSubmit={handleUpdate}>
                            <h3>Edit Draft</h3>

                            <Message message="" errors={errors} />

                            <label>Loan Type</label>
                            <select
                                name="loanType"
                                value={formData.loanType}
                                onChange={handleEditChange}
                            >
                                <option value="HOME">Home Loan</option>
                                <option value="PERSONAL">Personal Loan</option>
                                <option value="EDUCATION">Education Loan</option>
                                <option value="VEHICLE">Vehicle Loan</option>
                            </select>

                            <label>Amount</label>
                            <input
                                type="number"
                                name="amount"
                                value={formData.amount}
                                onChange={handleEditChange}
                            />

                            <label>Tenure in Months</label>
                            <input
                                type="number"
                                name="tenureMonths"
                                value={formData.tenureMonths}
                                onChange={handleEditChange}
                            />

                            <label>Purpose</label>
                            <textarea
                                name="purpose"
                                value={formData.purpose}
                                onChange={handleEditChange}
                            />

                            <button type="submit" disabled={actionRunning}>
                                {actionRunning ? "Saving..." : "Save Changes"}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setEditing(false);
                                    setErrors([]);
                                }}
                            >
                                Cancel Editing
                            </button>
                        </form>
                    )}
                </div>
            )}

            {isOwner && isPending && (
                <button
                    onClick={() => setConfirmAction("cancel")}
                    disabled={actionRunning}
                >
                    Cancel Request
                </button>
            )}

            {isAdmin && isPending && (
                <div className="admin-actions">
                    <h3>Review Request</h3>

                    <label htmlFor="remarks">Remarks</label>
                    <textarea
                        id="remarks"
                        value={remarks}
                        onChange={e => setRemarks(e.target.value)}
                        maxLength={300}
                        placeholder="Enter remarks (required for rejection)"
                    />

                    <button
                        onClick={() => setConfirmAction("approve")}
                        disabled={actionRunning}
                    >
                        Approve
                    </button>

                    <button
                        onClick={() => setConfirmAction("reject")}
                        disabled={actionRunning}
                    >
                        Reject
                    </button>
                </div>
            )}

            {confirmAction && (
                <ConfirmInline
                    message={confirmationMessages[confirmAction]}
                    onConfirm={handleAction}
                    onCancel={() => setConfirmAction("")}
                    confirmLabel="Yes, Confirm"
                    cancelLabel="Go Back"
                    disabled={actionRunning}
                />
            )}

            <p>
                <Link to="/requests">Back to Requests</Link>
            </p>
        </div>
    );
};

export default RequestDetailPage;
