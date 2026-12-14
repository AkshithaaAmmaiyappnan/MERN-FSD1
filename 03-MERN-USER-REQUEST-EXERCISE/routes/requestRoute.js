
const express = require("express");
const router = express.Router();

const {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest,
    cancelRequest,
    updateRequestStatus
} = require("../controller/requestController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// USER ROUTES
router.post("/", protect, authorizeRoles("USER"), createRequest);
router.get("/my", protect, authorizeRoles("USER"), getMyRequests);

// ADMIN ROUTE
router.get("/", protect, authorizeRoles("ADMIN"), getAllRequests);

// OWNER OR ADMIN
router.get("/:id", protect, getRequestById);

// OWNER ONLY
router.patch("/:id", protect, authorizeRoles("USER"), updateRequest);
router.patch("/:id/cancel", protect, authorizeRoles("USER"), cancelRequest);

// ADMIN ONLY
router.patch("/:id/status", protect, authorizeRoles("ADMIN"), updateRequestStatus);

module.exports = router;
