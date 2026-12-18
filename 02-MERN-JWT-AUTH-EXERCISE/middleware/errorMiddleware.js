
const errorMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";
    let errors;

    if (err.code === 11000) {
        statusCode = 409;
        message = "Email already exists";
    } else if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation failed";
        errors = Object.values(err.errors).map(error => error.message);
    } else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid user id";
    } else if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token expired, please login again";
    } else if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token";
    }

    if (statusCode >= 500) {
        statusCode = 500;
        message = "Internal server error";
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors })
    });
};

module.exports = errorMiddleware;
