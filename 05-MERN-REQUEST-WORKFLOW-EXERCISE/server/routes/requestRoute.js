
const express = require("express");
const router = express.Router();

const {
    createRequest,
    getMyRequestsController,
    getAllRequestsController,
    getRequest,
    updateRequest,
    submitRequest,
    discardRequest,
    cancelRequestController,
    decideRequestController
} = require("../controller/requestController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// USER ROUTES
router.post("/", protect, authorizeRoles("USER"), createRequest);
router.get("/my", protect, authorizeRoles("USER"), getMyRequestsController);

// ADMIN ROUTE
router.get("/", protect, authorizeRoles("ADMIN"), getAllRequestsController);

// COMMON REQUEST ROUTES
router.get("/:id", protect, getRequest);
router.patch("/:id", protect, updateRequest);
router.patch("/:id/submit", protect, submitRequest);
router.delete("/:id", protect, discardRequest);
router.patch("/:id/cancel", protect, cancelRequestController);

// ADMIN DECISION
router.patch("/:id/status", protect, authorizeRoles("ADMIN"), decideRequestController);

module.exports = router;
