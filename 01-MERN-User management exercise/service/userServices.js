
const User = require("../model/userSchema");

const addUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
};

const getAllUsers = async () => {
    return await User.find();
};

const getAUser = async (id) => {
    return await User.findById(id);
};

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
