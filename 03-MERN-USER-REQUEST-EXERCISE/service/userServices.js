
const deleteUser = async (userId) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    if (user.role === "ADMIN") {
        const error = new Error("Admin users cannot be deleted");
        error.statusCode = 403;
        throw error;
    }

    const result = await Request.deleteMany({ user: userId });
    await User.findByIdAndDelete(userId);

    return {
        user,
        deletedRequests: result.deletedCount
    };
};
