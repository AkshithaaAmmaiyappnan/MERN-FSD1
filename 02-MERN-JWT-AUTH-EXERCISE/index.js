require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use(cookieParser());

connectDB();

app.get("/health", (req, res) => {
    res.status(200).json({
        message: "JWT Authentication API is running"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});