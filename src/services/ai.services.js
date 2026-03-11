const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const genAI = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
});

const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description"),
    technicalquestion: z.array(
        z.object({
            question: z.string().describe("The technical question to be asked"),
            answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
            intention: z.string().describe("The intention of interviewer behind asking this question")
        })
    ).describe("the technical questions that will be asked in the interview, along with their answers and the intention of the interviewer behind asking them"),
    behavioralquestion: z.array(
        z.object({
            question: z.string().describe("The behavioral question to be asked"),
            answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
            intention: z.string().describe("The intention of interviewer behind asking this question")
        })
    ).describe("the behavioral questions that will be asked in the interview, along with their answers and the intention of the interviewer behind asking them"),
    skillgap: z.array(
        z.object({
            skill: z.string().describe("The skill that needs to be addressed"),
            severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap"),
        })
    ).describe("the skill gaps that need to be addressed, along with the day on which they need to be addressed and the task to be performed"),
    preparationtip: z.array(
        z.object({
            day: z.number().describe("The day on which the skill gap needs to be addressed"),
            focusArea: z.string().describe("The focus area of the skill gap"),
            task: z.array(z.string()).describe("The task to be performed to address the skill gap")
        })
    ).describe("the day-wise plan for the candidate to follow in order to prepare for the interview"),
    strengths: z.array(z.string()).describe("Key professional strengths of the candidate that align with the role"),
    aiRecommendation: z.string().describe("Final overall recommendation and encouraging closing thoughts for the candidate")
});

const generateInterviewReport = async (resume, selfdescription, jobdescription) => {
    try {

        // Generate the schema using built-in method and remove $schema tag
        const schema = interviewReportSchema.toJSONSchema();
        delete schema.$schema;

        const prompt = `Generate an interview report for a candidate who is going to appear for an interview for the position of ${jobdescription}. The candidate's resume is ${resume} and their self-introduction is ${selfdescription}.`
        const result = await genAI.models.generateContent({
            model: "gemini-3-flash-preview", // Using a valid model name
            systemInstruction: "You are an expert career coach and technical interviewer. Your goal is to analyze a candidate's resume and self-introduction against a job description and provide a comprehensive interview preparation report in JSON format.",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema
            }
        });

        return JSON.parse(result.text);
    } catch (error) {
        console.error("Error generating report:", error);
    }
};

// Uncomment to test automatically
// generateInterviewReport();

module.exports = { generateInterviewReport };