const { getUserById } = require("../service/authServices");
const { getAllUsers, updateUserRole, deleteUser } = require("../service/userServices");

const getProfile = async (req, res, next) => {
    try {
        const user = await getUserById(req.user._id);
        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();
        res.status(200).json({ users });
    } catch (error) {
        next(error);
    }
};

const changeUserRole = async (req, res, next) => {
    try {
        const { role } = req.body;
        const user = await updateUserRole(req.params.id, role);
        res.status(200).json({
            message: "User role updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

const removeUser = async (req, res, next) => {
    try {
        await deleteUser(req.params.id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = { getProfile, getUsers, changeUserRole, removeUser };