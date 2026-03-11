const jwt = require("jsonwebtoken");
const blacklistModel = require("../Models/blacklist.model");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "No token found" });
        }
        const blacklist = await blacklistModel.findOne({ token });
        if (blacklist) {
            return res.status(401).json({ message: "Token is blacklisted" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = { authMiddleware };
