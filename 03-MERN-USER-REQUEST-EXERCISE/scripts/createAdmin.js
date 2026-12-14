require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../model/userSchema");
const connectDB = require("../config/db");

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await User.findOne({ role: "ADMIN" });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const admin = await User.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            age: Number(process.env.ADMIN_AGE),
            role: "ADMIN"
        });

        console.log("Admin created successfully:", admin.email);
    } catch (error) {
        console.log("Admin creation failed:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

createAdmin();