
import axios from "axios";

const axiosClient = axios.create({
    baseURL: "/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
    unauthorizedHandler = handler;
};

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const config = error.config || {};
        const url = config.url || "";

        const isAuthRequest =
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/logout");

        if (
            error.response?.status === 401 &&
            !isAuthRequest &&
            !config.skipAuthRedirect
        ) {
            unauthorizedHandler?.();
        }

        return Promise.reject(error);
    }
);

export default axiosClient;
