
const express = require("express");
const router = express.Router();

const {
    createUser,
    fetchAllUsers,
    fetchUser,
    editUser,
    removeUser
} = require("../controller/userController");

router.post("/", createUser);

router.get("/", fetchAllUsers);

router.get("/:id", fetchUser);

router.patch("/:id", editUser);

router.delete("/:id", removeUser);

module.exports = router;
