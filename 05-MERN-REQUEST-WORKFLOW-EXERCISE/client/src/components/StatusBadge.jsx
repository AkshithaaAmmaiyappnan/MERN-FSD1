
const statusStyles = {
    DRAFT: {
        backgroundColor: "#dbeafe",
        color: "#1d4ed8"
    },
    PENDING: {
        backgroundColor: "#fef3c7",
        color: "#b45309"
    },
    APPROVED: {
        backgroundColor: "#dcfce7",
        color: "#15803d"
    },
    REJECTED: {
        backgroundColor: "#fee2e2",
        color: "#b91c1c"
    },
    CANCELLED: {
        backgroundColor: "#e5e7eb",
        color: "#4b5563"
    }
};

const StatusBadge = ({ status }) => {
    return (
        <span
            style={{
                ...statusStyles[status],
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600"
            }}
        >
            {status}
        </span>
    );
};

export default StatusBadge;

