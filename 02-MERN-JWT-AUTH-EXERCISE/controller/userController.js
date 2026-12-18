
const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../service/userServices");

const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE USER
const getUser = async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE USER
const updateUserController = async (req, res, next) => {
    try {
        if (
            Object.prototype.hasOwnProperty.call(req.body || {}, "role") &&
            req.user.role !== "ADMIN"
        ) {
            const error = new Error("Only ADMIN can change a role");
            error.statusCode = 403;
            throw error;
        }

        const user = await updateUser(req.params.id, req.body);

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// DELETE USER
const removeUser = async (req, res, next) => {
    try {
        await deleteUser(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    getUser,
    updateUserController,
    removeUser
};
