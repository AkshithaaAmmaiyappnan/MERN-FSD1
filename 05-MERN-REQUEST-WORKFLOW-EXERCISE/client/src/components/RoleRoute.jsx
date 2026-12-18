
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

const RoleRoute = ({ allowedRole }) => {
    const { user, status } = useAuth();

    if (status === "loading") {
        return <p>Checking session...</p>;
    }

    if (status === "guest") {
        return <Navigate to="/login" replace />;
    }

    if (user?.role !== allowedRole) {
        return <Navigate to="/not-allowed" replace />;
    }

    return <Outlet />;
};

export default RoleRoute;
