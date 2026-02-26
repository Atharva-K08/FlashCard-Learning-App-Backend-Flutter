const express = require("express");
const { registerUser, loginUser, fetchUsers } = require("../controller/user.controller");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", fetchUsers);

module.exports = router;