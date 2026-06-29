const bcrypt = require("bcrypt");
const prisma = require("../../config/prisma");
const ApiError = require("../../utils/ApiError");
const constants = require("../../config/constants");
const generateToken = require("../../utils/generateToken");

const register = async (userData) => {
    const { name, email, password, role = "USER" } = userData;
    const existingUser = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (existingUser) {
        throw new ApiError(409, "Email already exists");
    }
    const hashedPassword = await bcrypt.hash(password, constants.BCRYPT_SALT_ROUNDS);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

    return user;
};

const login = async ({ email, password }) => {

    const user = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (!user) {
        throw new ApiError(401, "Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new ApiError(401, "Invalid email or password");
    }

    const token = generateToken(user);
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token
    };
};

const getProfile = async (userId) => {

    return prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

};

module.exports = {
    register,
    login,
    getProfile
};