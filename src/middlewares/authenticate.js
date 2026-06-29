const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");
const ApiError = require("../utils/ApiError");
const constants = require("../config/constants");

module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new ApiError(401, "Authentication token is missing"));
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, constants.JWT_SECRET);

        const user = await prisma.user.findUnique({
            where: {
                id: decoded.id
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        });

        if (!user) {
            return next(new ApiError(401, "User not found"));
        }
        req.user = user;
        next();
    } catch (error) {
        next(new ApiError(401, "Invalid or expired token"));
    }
};