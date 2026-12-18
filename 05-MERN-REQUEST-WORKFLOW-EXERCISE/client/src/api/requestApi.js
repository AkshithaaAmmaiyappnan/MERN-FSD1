
import axiosClient from "./axiosClient";

// CREATE DRAFT
export const createRequest = async (requestData) => {
    const response = await axiosClient.post("/requests", requestData);
    return response.data;
};

// GET MY REQUESTS
export const getMyRequests = async () => {
    const response = await axiosClient.get("/requests/my");
    return response.data;
};

// GET ALL REQUESTS (ADMIN)
export const getAllRequests = async () => {
    const response = await axiosClient.get("/requests");
    return response.data;
};

// GET SINGLE REQUEST
export const getRequest = async (id) => {
    const response = await axiosClient.get(`/requests/${id}`);
    return response.data;
};

// UPDATE DRAFT
export const updateRequest = async (id, requestData) => {
    const response = await axiosClient.patch(`/requests/${id}`, requestData);
    return response.data;
};

// SUBMIT REQUEST
export const submitRequest = async (id) => {
    const response = await axiosClient.patch(`/requests/${id}/submit`);
    return response.data;
};

// DISCARD DRAFT
export const discardRequest = async (id) => {
    const response = await axiosClient.delete(`/requests/${id}`);
    return response.data;
};

// CANCEL REQUEST
export const cancelRequest = async (id) => {
    const response = await axiosClient.patch(`/requests/${id}/cancel`);
    return response.data;
};

// APPROVE OR REJECT REQUEST
export const decideRequest = async (id, decisionData) => {
    const response = await axiosClient.patch(`/requests/${id}/status`, decisionData);
    return response.data;
};

