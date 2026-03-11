const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique : [true , "username alredy taken"]
    },
    email: {
        type: String,
        required: true,
        unique : [true , "account already exists with this email address"]
    },
    password: {
        type: String,
        required: true,
    },
});

module.exports = mongoose.model("User", userSchema);