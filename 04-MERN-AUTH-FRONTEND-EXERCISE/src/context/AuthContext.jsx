
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { loginUser, registerUser, getCurrentUser, logoutUser } from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext();

const AuthProviderContent = ({ children }) => {
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState("loading");
    const [authMessage, setAuthMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        setUnauthorizedHandler(() => {
            setUser(null);
            setStatus("guest");
            setAuthMessage("Session expired. Please log in again.");
            navigate("/login", { replace: true });
        });

        return () => setUnauthorizedHandler(null);
    }, [navigate]);

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const data = await getCurrentUser({
                    skipAuthRedirect: true
                });
                setUser(data.user);
                setStatus("authenticated");
            } catch (error) {
                setUser(null);
                setStatus("guest");
            }
        };

        restoreSession();
    }, []);

    const register = async (userData) => {
        return await registerUser(userData);
    };

    const login = async (userData) => {
        const data = await loginUser(userData);
        setUser(data.user);
        setStatus("authenticated");
        setAuthMessage("");
        return data;
    };

    const logout = async () => {
        try {
            await logoutUser();
        } finally {
            setUser(null);
            setStatus("guest");
            setAuthMessage("");
        }
    };

    const reloadProfile = async () => {
        const data = await getCurrentUser();
        setUser(data.user);
        setStatus("authenticated");
        return data;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                status,
                authMessage,
                clearAuthMessage: () => setAuthMessage(""),
                register,
                login,
                logout,
                reloadProfile
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const AuthProvider = ({ children }) => (
    <AuthProviderContent>{children}</AuthProviderContent>
);

export const useAuth = () => useContext(AuthContext);
