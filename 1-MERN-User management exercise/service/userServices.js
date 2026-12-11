
const User = require("../model/userSchema");

// 1. Add User
const addUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
};

// 2. Get All Users
const getAllUsers = async () => {
    return await User.find();
};

// 3. Get A User
const getAUser = async (id) => {
    return await User.findById(id);
};

// 4. Update User
const updateUser = async (id, updateData) => {
    const user = await User.findById(id);

    if (!user) {
        return null;
    }

    Object.keys(updateData).forEach((key) => {
        user[key] = updateData[key];
    });

    return await user.save();
};

// 5. Delete User
const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
};
