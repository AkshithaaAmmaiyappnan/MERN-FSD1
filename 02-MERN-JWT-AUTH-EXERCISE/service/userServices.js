
const mongoose = require("mongoose");
const User = require("../model/userSchema");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateId = (userId) => {
    if (!mongoose.isValidObjectId(userId)) {
        throw createError("Invalid user id", 400);
    }
};

// GET ALL USERS
const getAllUsers = async () => {
    return User.find();
};

// GET SINGLE USER
const getUserById = async (userId) => {
    validateId(userId);

    const user = await User.findById(userId);

    if (!user) {
        throw createError("User not found", 404);
    }

    return user;
};

// UPDATE USER
const updateUser = async (userId, updates) => {
    validateId(userId);

    if (!updates || Object.keys(updates).length === 0) {
        throw createError("No fields provided to update", 400);
    }

    const user = await User.findById(userId);

    if (!user) {
        throw createError("User not found", 404);
    }

    const allowedFields = ["name", "email", "password", "age", "role"];

    for (const field of Object.keys(updates)) {
        if (!allowedFields.includes(field)) {
            throw createError("Invalid field to update", 400);
        }
        user[field] = updates[field];
    }

    await user.save();
    return user;
};

// DELETE USER
const deleteUser = async (userId) => {
    validateId(userId);

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
        throw createError("User not found", 404);
    }

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
