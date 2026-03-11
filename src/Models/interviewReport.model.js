const mongoose = require("mongoose");

const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Question is Required']
    },
    answer: {
        type: String,
        required: [true, 'Answer is Required']
    },
    intention: {
        type: String,
        required: [true, 'Intention is Required']
    }
}, {
    id: false
})

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Question is Required']
    },
    answer: {
        type: String,
        required: [true, 'Answer is Required']
    },
    intention: {
        type: String,
        required: [true, 'Intention is Required']
    }
}, {
    id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, 'Skill is Required']
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, 'Severity is Required']
    }
}, {
    id: false
})

const preparationTipSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, 'Day is Required']
    },
    focusArea: {
        type: String,
        required: [true, 'Focus Area is Required']
    },
    task: {
        type: [String],
        required: [true, 'Task is Required']
    }
}, {
    id: false
})

const interviewReportSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    jobDescription: {
        type: String,
        required: [true, 'Job Description is Required']
    },
    selfDescription: {
        type: String,
        required: [true, 'Self Introduction is Required']
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    resume: {
        type: String,
    },
    technicalquestion: [technicalQuestionSchema],
    behavioralquestion: [behavioralQuestionSchema],
    skillgap: [skillGapSchema],
    preparationtip: [preparationTipSchema],
    strengths: [String],
    aiRecommendation: {
        type: String,
    }
}, {
    timestamps: true
})

module.exports = mongoose.model("InterviewReport", interviewReportSchema);
