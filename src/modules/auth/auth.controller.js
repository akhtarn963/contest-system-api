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

module.exports = {
    register,
    login
};