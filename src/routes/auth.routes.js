const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser, getme } = require("../controller/auth.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.get("/me", authMiddleware, getme);

module.exports = router;