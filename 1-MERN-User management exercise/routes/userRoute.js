
const express = require("express");
const router = express.Router();

const {
    createUser,
    fetchAllUsers,
    fetchUser,
    editUser,
    removeUser
} = require("../controller/userController");

// Add User
router.post("/", createUser);

// Get All Users
router.get("/", fetchAllUsers);

// Get A User
router.get("/:id", fetchUser);

// Update User
router.patch("/:id", editUser);

// Delete User
router.delete("/:id", removeUser);

module.exports = router;
