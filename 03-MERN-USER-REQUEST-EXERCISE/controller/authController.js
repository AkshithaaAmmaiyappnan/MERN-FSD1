
const { registerUser, loginUser } = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const getSafeUser = (user) => {
    const safeUser = user.toObject ? user.toObject() : { ...user };
    delete safeUser.password;
    return safeUser;
};

const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);
        res.status(201).json({
            message: "User registered successfully",
            user: getSafeUser(user)
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await loginUser(email, password);
        generateToken(user._id, res);

        res.status(200).json({
            message: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

const logout = (req, res) => {
    res.cookie("token", "", {
        httpOnly: true,
        expires: new Date(0)
    });

    res.status(200).json({ message: "Logout successful" });
};

const getMe = (req, res) => {
    res.status(200).json({ user: getSafeUser(req.user) });
};

module.exports = { register, login, logout, getMe };
