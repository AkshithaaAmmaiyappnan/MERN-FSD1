const User = require("../model/userSchema");

const registerUser = async (userData) => {
    const { name, email, password, age } = userData;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email already exists");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.create({
        name,
        email,
        password,
        age,
        role: "USER"
    });

    return user;
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    return user;
};

const getUserById = async (userId) => {
    return await User.findById(userId).select("-password");
};

module.exports = { registerUser, loginUser, getUserById };
