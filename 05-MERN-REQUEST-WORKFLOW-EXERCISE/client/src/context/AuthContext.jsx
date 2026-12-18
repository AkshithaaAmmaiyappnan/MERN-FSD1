
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { register as registerApi, login as loginApi, logout as logoutApi, getMe } from "../api/authApi";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState("loading");
    const isRestoring = useRef(false);
    const navigate = useNavigate();

    // RESTORE SESSION AND HANDLE 401 RESPONSES
    useEffect(() => {
        const interceptorId = axiosClient.interceptors.response.use(
            response => response,
            error => {
                const url = error.config?.url || "";
                const isAuthEndpoint = [
                    "/auth/login",
                    "/auth/register",
                    "/auth/logout"
                ].some(endpoint => url.endsWith(endpoint));

                const isInitialMe = url.endsWith("/auth/me") && isRestoring.current;

                if (error.response?.status === 401 && !isAuthEndpoint && !isInitialMe) {
                    setUser(null);
                    setStatus("guest");
                    navigate("/login", {
                        replace: true,
                        state: { message: "Session expired. Please log in again." }
                    });
                }

                return Promise.reject(error);
            }
        );

        const restoreSession = async () => {
            isRestoring.current = true;

            try {
                const response = await getMe();
                setUser(response.data);
                setStatus("authenticated");
            } catch {
                setUser(null);
                setStatus("guest");
            } finally {
                isRestoring.current = false;
            }
        };

        restoreSession();

        return () => {
            axiosClient.interceptors.response.eject(interceptorId);
        };
    }, [navigate]);

    // REGISTER
    const register = async (userData) => {
        return registerApi(userData);
    };

    // LOGIN
    const login = async (credentials) => {
        const response = await loginApi(credentials);
        setUser(response.data);
        setStatus("authenticated");
        return response;
    };

    // LOGOUT
    const logout = async () => {
        try {
            await logoutApi();
        } finally {
            setUser(null);
            setStatus("guest");
            navigate("/login", { replace: true });
        }
    };

    // RELOAD PROFILE
    const refreshUser = async () => {
        const response = await getMe();
        setUser(response.data);
        setStatus("authenticated");
        return response.data;
    };

    return (
        <AuthContext.Provider value={{
            user,
            status,
            register,
            login,
            logout,
            refreshUser
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
