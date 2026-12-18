
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized, please login"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists"
            });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
};

// ROLE AUTHORIZATION
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied: ${roles[0]} role required`
            });
        }

        next();
    };
};

// OWNER OR ADMIN ACCESS
const ownProfileOrAdmin = (req, res, next) => {
    if (
        req.user._id.toString() !== req.params.id &&
        req.user.role !== "ADMIN"
    ) {
        return res.status(403).json({
            success: false,
            message: "Access denied: you can only access your own profile"
        });
    }

    next();
};

module.exports = {
    protect,
    authorizeRoles,
    ownProfileOrAdmin
};
