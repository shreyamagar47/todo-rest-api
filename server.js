const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();
connectDB();
const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Main route
app.get("/", (req, res) => {
    res.send("To-Do API is Running!");
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global error handling
app.use((error, req, res, next) => {
    console.log(error.message);

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});