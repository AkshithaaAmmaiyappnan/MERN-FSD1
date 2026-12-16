
import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

const HomeRedirect = () => {
    const { status } = useAuth();

    if (status === "loading") {
        return <p>Loading...</p>;
    }

    return (
        <Navigate
            to={status === "authenticated" ? "/dashboard" : "/login"}
            replace
        />
    );
};

const App = () => {
    return (
        <Routes>
            <Route element={<PublicOnlyRoute />}>
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

            <Route path="/" element={<HomeRedirect />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
};

export default App;
