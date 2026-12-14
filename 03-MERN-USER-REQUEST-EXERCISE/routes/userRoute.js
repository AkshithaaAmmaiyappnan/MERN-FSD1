const express = require("express");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const { getProfile, getUsers, changeUserRole, removeUser } = require("../controller/userController");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.get("/", protect, authorizeRoles("ADMIN"), getUsers);
router.put("/:id/role", protect, authorizeRoles("ADMIN"), changeUserRole);
router.delete("/:id", protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;