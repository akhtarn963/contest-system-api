const authService = require("./auth.service");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");

const register = asyncHandler(async (req, res) => {
    const user = await authService.register(req.body);

    return res.status(201).json(
        new ApiResponse(
            true,
            "User registered successfully",
            user
        )
    );
});

const login = asyncHandler(async (req, res) => {

    const result = await authService.login(req.body);
    return res.status(200).json(
        new ApiResponse(
            true,
            "Login successful",
            result
        )
    );
});

const getProfile = asyncHandler(async (req, res) => {

    const user = await authService.getProfile(req.user.id);

    return res.json(
        new ApiResponse(
            true,
            "Profile fetched successfully",
            user
        )
    );
});

module.exports = {
    register,
    login,
    getProfile
};