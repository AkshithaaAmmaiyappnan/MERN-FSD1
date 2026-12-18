
import { Link } from "react-router";

const NotAllowedPage = () => {
    return (
        <div className="not-allowed-container">
            <h1>Not Allowed</h1>
            <p>You do not have permission to access this page.</p>
            <Link to="/dashboard">Back to Dashboard</Link>
        </div>
    );
};

export default NotAllowedPage;
