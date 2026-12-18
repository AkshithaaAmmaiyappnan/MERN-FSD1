
const express = require("express");

const {
    protect,
    authorizeRoles,
    ownProfileOrAdmin
} = require("../middleware/authMiddleware");

const {
    getUsers,
    getUser,
    updateUserController,
    removeUser
} = require("../controller/userController");

const router = express.Router();

router.get("/", protect, authorizeRoles("ADMIN"), getUsers);

router.get("/:id", protect, ownProfileOrAdmin, getUser);

router.patch("/:id", protect, ownProfileOrAdmin, updateUserController);

router.delete("/:id", protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;
