
const express = require("express");
const {
    getProfile,
    getUsers,
    getUser,
    getUserLoanRequests,
    changeUserRole,
    removeUser
} = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.get("/", protect, authorizeRoles("ADMIN"), getUsers);
router.get("/:id/requests", protect, authorizeRoles("ADMIN"), getUserLoanRequests);
router.get("/:id", protect, authorizeRoles("ADMIN"), getUser);
router.put("/:id/role", protect, authorizeRoles("ADMIN"), changeUserRole);
router.delete("/:id", protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;
