
import axiosClient from "./axiosClient";

export const registerUser = async (userData) => {
    const response = await axiosClient.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await axiosClient.post("/auth/login", userData);
    return response.data;
};

export const getCurrentUser = async (config = {}) => {
    const response = await axiosClient.get("/auth/me", config);
    return response.data;
};

export const logoutUser = async () => {
    const response = await axiosClient.post("/auth/logout");
    return response.data;
};
