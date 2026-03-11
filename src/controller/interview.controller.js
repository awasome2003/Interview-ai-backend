const pdfParse = require("pdf-parse");
const { generateInterviewReport } = require("../services/ai.services");
const interviewReportModel = require("../Models/interviewReport.model");

const generateInterviewReportController = async (req, res) => {
    try {
        const resumeFile = req.file;
        const pdfData = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
        const resumeText = pdfData.text;
        const { selfDescription, jobDescription } = req.body;

        const interviewReportByAi = await generateInterviewReport(
            resumeText,
            selfDescription,
            jobDescription
        );

        const interviewReport = new interviewReportModel({
            ...interviewReportByAi,
            user: req.user.id,
            selfDescription,
            jobDescription
        });
        await interviewReport.save();
        res.status(200).json({ interviewReport, message: "Interview report generated successfully" });

    } catch (error) {
        console.error("Error generating report:", error);
        res.status(500).json({ message: "Error generating report" });
    }
};

const getInterviewReportByIdController = async (req, res) => {
    try {
        const report = await interviewReportModel.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!report) {
            return res.status(404).json({ message: "Report not found" });
        }

        res.status(200).json({ interviewReport: report });
    } catch (error) {
        console.error("Error fetching report:", error);
        res.status(500).json({ message: "Error fetching report" });
    }
};

module.exports = { generateInterviewReportController, getInterviewReportByIdController };