// Importing express app and auth routes
const express = require("express");
const authRouter = require("./router/authRouter");

// Setupping the dotenv for access to the .env file
require("dotenv").config();

// Package setuping for mongoose, PORT and initiate express app
const mongoose = require("mongoose");

const port = process.env.PORT || 4000;

const app = express();

// Attach request from express app parameter and JSON body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware for request details
app.use((req, res, next) => {
    console.log("New request is made!");
    console.log("Host: " + req.hostname);
    console.log("Path: " + req.path);
    console.log("Method: " + req.method);
    next(); // Move to next middleware  
});

app.get("/", (req, res) => res.send("Hallo abdul"));

app.use("/api/user", authRouter);

// Connect to mongoose MongoDB Cluster
mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Succesfully connected to MongoDB DB Cluster!");
        app.listen(port, () => console.log(`Server is going on port ${port}!`));
    })
    .catch((error) => {
        console.error("Failed to connect MongoDB DB Cluster..." + error);
    })