
const {
    createDraft,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateDraft,
    submitDraft,
    discardDraft,
    cancelRequest,
    decideRequest
} = require("../service/requestServices");

// CREATE REQUEST
const createRequest = async (req, res, next) => {
    try {
        const request = await createDraft(req.user._id, req.body || {});
        res.status(201).json({
            success: true,
            message: "Draft created successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// GET MY REQUESTS
const getMyRequestsController = async (req, res, next) => {
    try {
        const requests = await getMyRequests(req.user._id);
        res.status(200).json({
            success: true,
            message: "Requests fetched successfully",
            count: requests.length,
            data: requests
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL REQUESTS
const getAllRequestsController = async (req, res, next) => {
    try {
        const requests = await getAllRequests();
        res.status(200).json({
            success: true,
            message: "Requests fetched successfully",
            count: requests.length,
            data: requests
        });
    } catch (error) {
        next(error);
    }
};

// GET ONE REQUEST
const getRequest = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Request fetched successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE DRAFT
const updateRequest = async (req, res, next) => {
    try {
        const request = await updateDraft(req.params.id, req.user, req.body || {});
        res.status(200).json({
            success: true,
            message: "Draft updated successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// SUBMIT REQUEST
const submitRequest = async (req, res, next) => {
    try {
        const request = await submitDraft(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Request submitted successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// DISCARD DRAFT
const discardRequest = async (req, res, next) => {
    try {
        const request = await discardDraft(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Draft discarded successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// CANCEL REQUEST
const cancelRequestController = async (req, res, next) => {
    try {
        const request = await cancelRequest(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Request cancelled successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// ADMIN APPROVE OR REJECT
const decideRequestController = async (req, res, next) => {
    try {
        const request = await decideRequest(req.params.id, req.user._id, req.body || {});
        const message = request.status === "APPROVED"
            ? "Request approved successfully"
            : "Request rejected successfully";

        res.status(200).json({
            success: true,
            message,
            data: request
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createRequest,
    getMyRequestsController,
    getAllRequestsController,
    getRequest,
    updateRequest,
    submitRequest,
    discardRequest,
    cancelRequestController,
    decideRequestController
};
