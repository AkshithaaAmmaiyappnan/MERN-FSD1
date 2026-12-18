
const { registerUser, loginUser } = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
};

const safeUser = (user) => {
    const userData = user.toObject();
    delete userData.password;
    return userData;
};

// REGISTER
const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: safeUser(user)
        });
    } catch (error) {
        next(error);
    }
};

// LOGIN
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await loginUser(email, password);
        const token = generateToken(user._id);

        res.cookie("token", token, cookieOptions);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: safeUser(user)
        });
    } catch (error) {
        next(error);
    }
};

// LOGOUT
const logout = (req, res) => {
    res.clearCookie("token", cookieOptions);
    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

// CURRENT USER
const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        data: safeUser(req.user)
    });
};

module.exports = { register, login, logout, getMe };

