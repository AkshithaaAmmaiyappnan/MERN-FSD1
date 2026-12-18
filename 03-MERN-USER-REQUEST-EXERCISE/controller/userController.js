
const { getUserById: getAuthUserById } = require("../service/authServices");
const {
    getAllUsers,
    getUserById,
    getUserRequests,
    updateUserRole,
    deleteUser
} = require("../service/userServices");

// GET OWN PROFILE
const getProfile = async (req, res, next) => {
    try {
        const user = await getAuthUserById(req.user._id);
        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL USERS
const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();
        res.status(200).json({ users });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE USER
const getUser = async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);
        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};

// GET USER LOAN REQUESTS
const getUserLoanRequests = async (req, res, next) => {
    try {
        const requests = await getUserRequests(req.params.id);
        res.status(200).json({ requests });
    } catch (error) {
        next(error);
    }
};

// CHANGE USER ROLE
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

// DELETE USER
const removeUser = async (req, res, next) => {
    try {
        const result = await deleteUser(req.params.id);

        res.status(200).json({
            message: "User deleted successfully",
            deletedRequests: result.deletedRequests
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProfile,
    getUsers,
    getUser,
    getUserLoanRequests,
    changeUserRole,
    removeUser
};
