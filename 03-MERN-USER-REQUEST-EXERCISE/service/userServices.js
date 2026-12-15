
const mongoose = require("mongoose");
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getAllUsers = async () => {
    return await User.find().select("-password");
};

const getUserById = async (userId) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

const getUserRequests = async (userId) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return await Request.find({ user: userId })
        .populate("user", "name email role")
        .populate("reviewedBy", "name email");
};

const updateUserRole = async (userId, role) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    if (!["USER", "ADMIN"].includes(role)) {
        const error = new Error("Invalid role");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    user.role = role;
    await user.save();

    return await User.findById(userId).select("-password");
};

const deleteUser = async (userId) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    if (user.role === "ADMIN") {
        const error = new Error("Admin users cannot be deleted");
        error.statusCode = 403;
        throw error;
    }

    await Request.deleteMany({ user: userId });
    await User.findByIdAndDelete(userId);

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserRequests,
    updateUserRole,
    deleteUser
};
