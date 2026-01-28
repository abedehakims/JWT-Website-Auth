const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");

// Making user's object schema
const Schema = mongoose.Schema;

// Making schema for the user
const userSchema = new Schema({
    email: {
        type: String,
        required: true, // Must be filled
        unique: true, // Will causing error if the email was registered
    },
    password: {
        type: String,
        required: true,
    },
});

// === ADVANCE SECURITY (SIGN-UP) ===
// Salt email and hash password before save to database
userSchema.statics.signup = async function (email, password) {
    // -- Step 1 -- : Email and password validation
    if (!email || !password) {
        throw Error("One or more fields are empty"); // Error handling if the input user fields are empty
    }
    // Use the validator for check the email and strong password
    if (!validator.isEmail(email)) {
        throw Error("Email is not valid, please enter a valid email");
    }
    if (!validator.isStrongPassword(password)) {
        throw Error("Password is not strong enough, please enter a stronger password (combine number, small and capital letters and symbols");
    }

    // -- Step 2 -- : Check the email if it's registered
    const exist = await this.findOne({ email });
    // This will checking on the collection database user
    if (exist) {
        throw Error("Email is already exists");
    }

    // -- Step 3 -- : Hash password
    const salt = await bcrypt.genSalt(10);

    // -- Step 4 -- : After hash, save the user account to DB
    const hash = await bcrypt.hash(password, salt);
    const user = await this.create({ email, password: hash });

    return user;
}

// === ADVANCE SECURITY (LOGIN) ===
// Verify email and password user while login
userSchema.statics.login = async function (email, password) {
    // -- Step 1 -- : Validate email dan password
    if (!email || !password) {
        throw Error("One or more fields are empty");
    }

    // -- Step 2 -- : Check the email if it's NOT registered
    if (!user) {
        throw Error("Email is not registered yet, please register first");
    }

    // -- Step 3 -- : Comparing the password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw Error("Incorrect password");
    }

    // -- Step 4 -- : If all the validation succeded, return user to next course
    return user;
}

// Make user model to collection DB Save
module.exports = mongoose.model("user", userSchema);