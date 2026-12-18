
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateId = (id) => {
    if (!/^[a-f\d]{24}$/i.test(id)) {
        throw createError("Invalid request id", 400);
    }
};

const findRequest = async (id) => {
    validateId(id);
    const request = await Request.findById(id);

    if (!request || request.isDeleted) {
        throw createError("Request not found", 404);
    }

    return request;
};

const checkOwner = (request, user) => {
    if (request.user.toString() !== user._id.toString()) {
        throw createError(
            "Access denied: only the owner can edit, submit, cancel or discard this request",
            403
        );
    }
};

const checkDraftVisibility = (request, user) => {
    if (user.role === "ADMIN" && request.status === "DRAFT") {
        throw createError("Request not found", 404);
    }
};

// CREATE DRAFT
const createDraft = async (userId, data) => {
    const { loanType, amount, tenureMonths, purpose } = data;

    return await Request.create({
        user: userId,
        loanType,
        amount,
        tenureMonths,
        purpose
    });
};

// GET MY REQUESTS
const getMyRequests = async (userId) => {
    return await Request.find({
        user: userId,
        isDeleted: false
    })
        .populate("user", "name email role")
        .populate("reviewedBy", "name email")
        .sort({ createdAt: -1 });
};

// GET ALL REQUESTS (ADMIN)
const getAllRequests = async () => {
    return await Request.find({
        status: { $ne: "DRAFT" },
        isDeleted: false
    })
        .populate("user", "name email role")
        .populate("reviewedBy", "name email")
        .sort({ createdAt: -1 });
};

// GET ONE REQUEST
const getRequestById = async (id, user) => {
    const request = await findRequest(id);

    checkDraftVisibility(request, user);

    if (
        user.role === "USER" &&
        request.user.toString() !== user._id.toString()
    ) {
        throw createError(
            "Access denied: you can only access your own requests",
            403
        );
    }

    await request.populate("user", "name email role");
    await request.populate("reviewedBy", "name email");

    return request;
};

// EDIT DRAFT
const updateDraft = async (id, user, updates) => {
    const request = await findRequest(id);

    checkDraftVisibility(request, user);
    checkOwner(request, user);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be edited", 409);
    }

    const allowedFields = [
        "loanType",
        "amount",
        "tenureMonths",
        "purpose"
    ];

    const fields = Object.keys(updates || {});

    if (fields.length === 0) {
        throw createError("No fields provided to update", 400);
    }

    if (fields.some(field => !allowedFields.includes(field))) {
        throw createError(
            "Only loanType, amount, tenureMonths and purpose can be edited",
            400
        );
    }

    Object.assign(request, updates);
    await request.save();

    return request;
};

// SUBMIT DRAFT
const submitDraft = async (id, user) => {
    const request = await findRequest(id);

    checkDraftVisibility(request, user);
    checkOwner(request, user);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be submitted", 409);
    }

    request.status = "PENDING";
    request.submittedAt = new Date();

    await request.save();
    return request;
};

// DISCARD DRAFT
const discardDraft = async (id, user) => {
    const request = await findRequest(id);

    checkDraftVisibility(request, user);
    checkOwner(request, user);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be discarded", 409);
    }

    request.isDeleted = true;
    request.deletedAt = new Date();

    await request.save();
    return request;
};

// CANCEL REQUEST
const cancelRequest = async (id, user) => {
    const request = await findRequest(id);

    checkOwner(request, user);

    if (request.status !== "PENDING") {
        throw createError("Only PENDING requests can be cancelled", 409);
    }

    request.status = "CANCELLED";
    await request.save();

    return request;
};

// APPROVE OR REJECT REQUEST
const decideRequest = async (id, adminId, data) => {
    const { status, remarks } = data;

    if (!["APPROVED", "REJECTED"].includes(status)) {
        throw createError("Status must be APPROVED or REJECTED", 400);
    }

    const request = await findRequest(id);

    if (request.status === "DRAFT") {
        throw createError("Request not found", 404);
    }

    if (request.status !== "PENDING") {
        throw createError(
            "Only PENDING requests can be approved or rejected",
            409
        );
    }

    if (status === "REJECTED" && !remarks?.trim()) {
        throw createError(
            "Remarks are required when rejecting a request",
            400
        );
    }

    request.status = status;
    request.reviewedBy = adminId;
    request.reviewedAt = new Date();
    request.remarks = remarks?.trim() || "";

    await request.save();
    return request;
};

module.exports = {
    createDraft,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateDraft,
    submitDraft,
    discardDraft,
    cancelRequest,
    decideRequest
};
