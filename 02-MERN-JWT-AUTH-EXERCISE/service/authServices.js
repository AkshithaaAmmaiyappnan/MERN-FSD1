
const User = require("../model/userSchema");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// REGISTER USER
const registerUser = async (userData) => {
    const { name, email, password, age } = userData || {};

    const user = await User.create({
        name,
        email: typeof email === "string" ? email.trim().toLowerCase() : email,
        password,
        age,
        role: "USER"
    });

    return user;
};

// LOGIN USER
const loginUser = async (email, password) => {
    if (typeof email !== "string" || !email.trim() || !password) {
        throw createError("Email and password are required", 400);
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    }).select("+password");

    if (!user) {
        throw createError("User not found with this email", 404);
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        throw createError("Incorrect password", 401);
    }

    return user;
};

// GET USER BY ID
const getUserById = async (userId) => {
    return User.findById(userId);
};

module.exports = { registerUser, loginUser, getUserById };
