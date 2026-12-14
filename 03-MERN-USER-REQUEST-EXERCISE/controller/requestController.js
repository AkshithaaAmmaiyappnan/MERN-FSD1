
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

// SUBMIT A LOAN REQUEST
const createRequest = async (req, res, next) => {
    try {
        const { loanType, amount, tenureMonths, purpose } = req.body;

        const request = await Request.create({
            user: req.user._id,
            loanType,
            amount,
            tenureMonths,
            purpose
        });

        res.status(201).json({
            message: "Loan request submitted successfully",
            request
        });
    } catch (error) {
        next(error);
    }
};

// GET LOGGED-IN USER'S REQUESTS
const getMyRequests = async (req, res, next) => {
    try {
        const requests = await Request.find({ user: req.user._id })
            .populate("user", "name email role")
            .populate("reviewedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: requests.length,
            requests
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL LOAN REQUESTS (ADMIN)
const getAllRequests = async (req, res, next) => {
    try {
        const requests = await Request.find()
            .populate("user", "name email role")
            .populate("reviewedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: requests.length,
            requests
        });
    } catch (error) {
        next(error);
    }
};

// GET REQUEST BY ID (OWNER OR ADMIN)
const getRequestById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid request ID" });
        }

        const request = await Request.findById(id)
            .populate("user", "name email role")
            .populate("reviewedBy", "name email");

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (
            req.user.role !== "ADMIN" &&
            request.user._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to view this request"
            });
        }

        res.status(200).json({ request });
    } catch (error) {
        next(error);
    }
};

// UPDATE PENDING REQUEST (OWNER ONLY)
const updateRequest = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid request ID" });
        }

        const allowedFields = ["loanType", "amount", "tenureMonths", "purpose"];
        const updates = Object.keys(req.body);

        if (updates.length === 0 || updates.some(field => !allowedFields.includes(field))) {
            return res.status(400).json({ message: "Invalid fields in request body" });
        }

        const request = await Request.findById(id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to update this request" });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({ message: "Only pending requests can be updated" });
        }

        Object.assign(request, req.body);
        await request.save();

        res.status(200).json({
            message: "Loan request updated successfully",
            request
        });
    } catch (error) {
        next(error);
    }
};

// CANCEL PENDING REQUEST (OWNER ONLY)
const cancelRequest = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid request ID" });
        }

        const request = await Request.findById(id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to cancel this request" });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({ message: "Only pending requests can be cancelled" });
        }

        request.status = "CANCELLED";
        await request.save();

        res.status(200).json({
            message: "Loan request cancelled successfully",
            request
        });
    } catch (error) {
        next(error);
    }
};

// ADMIN APPROVE OR REJECT REQUEST
const updateRequestStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status, remarks } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid request ID" });
        }

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({ message: "Status must be APPROVED or REJECTED" });
        }

        if (status === "REJECTED" && !remarks?.trim()) {
            return res.status(400).json({ message: "Remarks are required when rejecting a request" });
        }

        if (remarks && remarks.length > 300) {
            return res.status(400).json({ message: "Remarks cannot exceed 300 characters" });
        }

        const request = await Request.findById(id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({ message: "Only pending requests can be reviewed" });
        }

        request.status = status;
        request.reviewedBy = req.user._id;
        request.remarks = remarks?.trim() || "";
        request.reviewedAt = new Date();

        await request.save();

        res.status(200).json({
            message: `Loan request ${status.toLowerCase()} successfully`,
            request
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest,
    cancelRequest,
    updateRequestStatus
};
