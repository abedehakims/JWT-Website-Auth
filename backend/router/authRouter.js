const express = require('express');
const { user_signup, user_login } = require('../controller/user_controller');

// Making routes for authentication
const router = express.Router();

// Authentication for user (splitting controller)
router.post("/signup", user_signup);
router.post("/login", user_login);

// Exporting the router
module.exports = router;