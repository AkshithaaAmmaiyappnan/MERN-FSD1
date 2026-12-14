const User = require("../model/userSchema");

const getAllUsers = async () => {
    return await User.find().select("-password");
};

const updateUserRole = async (userId, role) => {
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

    return user;
};

const deleteUser = async (userId) => {
    const user = await User.findByIdAndDelete(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = { getAllUsers, updateUserRole, deleteUser };