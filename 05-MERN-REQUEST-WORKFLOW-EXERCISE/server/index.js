
require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoute");
const requestRoutes = require("./routes/requestRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from environment variables");
}

const app = express();

app.use(express.json());
app.use(cookieParser());

// HEALTH CHECK
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server is running"
    });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/requests", requestRoutes);

// UNKNOWN ROUTE
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// ERROR MIDDLEWARE
app.use(errorMiddleware);

// START SERVER
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
