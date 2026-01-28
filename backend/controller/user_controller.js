const User = require("../model/userModel");
const jwt = require("jsonwebtoken");

// Function declaration for JWT Token
const createToken = (_id) => {
    return jwt.sign(
        { _id }, // User ID Payload
        process.env.SECRET_KEY, // Taking token's key
        { expiresIn: "3d" } // expires in 3 day
    );
};

const user_signup = async (req, res) => {
    console.log("Signing up user...");
    const { email, password } = req.body;
    try {
        // The user is in schema model, schema used for function access
        // And also make the data user in database
        const user = await User.signup(email, password);
        console.log('Generating token for new user...');
        const token = createToken(user._id);
        console.log('Token generated successfully' + token);
        res.status(200).json({ email, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const user_login = async (req, res) => {
    console.log("Logging in user...");
    const { email, password } = req.body;
    try {
        // Use same method as signup user
        const user = await User.login(email, password);
        const token = createToken(user._id);
        res.status(200).json({ email, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    user_login,
    user_signup
}