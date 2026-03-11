const express = require("express");
const router = express.Router();
// const { generateInterviewReport } = require("../services/ai.services");
const {
    generateInterviewReportController,
    getInterviewReportByIdController
} = require("../controller/interview.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/file.middleware");

router.post("/generate-interview-report", authMiddleware, upload.single("resume"), generateInterviewReportController);
router.get("/report/:id", authMiddleware, getInterviewReportByIdController);

module.exports = router;