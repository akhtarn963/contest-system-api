const express = require("express");

const router = express.Router();

const authController = require("./auth.controller");
const {registerValidation,loginValidation} = require("./auth.validation");
const validate = require("../../middlewares/validate");
const authenticate = require("../../middlewares/authenticate");
const { loginLimiter } = require("../../middlewares/rateLimiter");
/////////// register route
router.post(
    "/register",
    registerValidation,
    validate,
    authController.register
);
//////////// login route
router.post(
    "/login",
    loginLimiter,
    loginValidation,
    validate,
    authController.login
);
//////////// get profile route
router.get(
    "/profile",
    authenticate,
    authController.getProfile
);

module.exports = router;