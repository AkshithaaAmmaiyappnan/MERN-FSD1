
const User = require("../model/userSchema");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// REGISTER USER
const registerUser = async (userData) => {
    const { name, email, password, age } = userData || {};
    const normalizedEmail = typeof email === "string"
        ? email.trim().toLowerCase()
        : email;

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
        throw createError("Email already exists", 409);
    }

    const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        age,
        role: "USER"
    });

    return user;
};

// LOGIN USER
const loginUser = async (email, password) => {
    const normalizedEmail = typeof email === "string"
        ? email.trim().toLowerCase()
        : email;

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
        throw createError("User not found", 404);
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        throw createError("Incorrect password", 401);
    }

    return user;
};

// GET USER BY ID
const getUserById = async (userId) => {
    return await User.findById(userId).select("-password");
};

module.exports = { registerUser, loginUser, getUserById };
