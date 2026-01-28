const User = require("../model/userModel");
const jwt = require("jsonwebtoken");

// Middleware for first run before the new request is made
const requireAuth = async (req, res, next) => {
    // Take the auth from the header
    const { authorization } = req.header;
    if (!authorization) {
        res.status(401).json({ error: "Authorization token required" });
    }
    console.log("Authorization token = " + authorization);

    // Getting token and let the "bearer string" is running
    const token = authorization.split(" ")[1];
    try {
        // The JWT will verify token and return user ID
        const { _id } = await jwt.verify(token, process.env.SECRET_KEY);
        // Request parameter "user"
        req.user = await User.findOne({ _id }).select("_id");
        next(); // Continue to the next request  
    } catch (error) {
        res.status(401).json({ error });
    }
};

module.exports = requireAuth;