const dotenv = require("dotenv");
dotenv.config();
const app = require("./src/app");
const connectDB = require("./src/config/database");
// const { generateInterviewReport } = require("./src/services/ai.services");
// const { resume, selfdescription, jobdescription } = require("./src/services/temp.services");    

connectDB();

// generateInterviewReport(resume, selfdescription, jobdescription);

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server started on port ${process.env.PORT}`);
});