//Importing required dependencies:
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Initialize an Express app
const app = express();
require("./src/config/db");

// Import routes and configuration files
const routes = require("./src/routes/v1");
const config = require("./src/config");
const { notFound, errorHandler } = require("./src/middleware/error");
const { default: mongoose } = require("mongoose");

// Middleware to enable CORS (Cross-Origin Resource Sharing)
app.use(cors({
    origin:' http://localhost:3000',
    credentials:true,
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods:['GET', 'POST', 'PUT', 'DELETE']
}));

// Middleware to parse incoming JSON requests
app.use(express.json());

// Middleware to parse URL-encoded data (for form submissions, etc.)
app.use(express.urlencoded({ extended: true }));

// Middleware to parse cookies from the incoming requests
app.use(cookieParser());

// Use the routes with a prefix defined in the config file
app.use(config.PREFIX, routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
