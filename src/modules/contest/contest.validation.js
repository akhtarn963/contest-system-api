const { body } = require("express-validator");

const createContestValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Contest name is required"),

    body("type")
        .isIn(["NORMAL", "VIP"])
        .withMessage("Contest type must be NORMAL or VIP"),

    body("startTime")
        .isISO8601()
        .withMessage("Valid start time is required"),

    body("endTime")
        .isISO8601()
        .withMessage("Valid end time is required"),

    body("prizeTitle")
        .trim()
        .notEmpty()
        .withMessage("Prize title is required")
];

const updateContestValidation = [
    body("name")
        .optional()
        .trim()
        .notEmpty(),

    body("type")
        .optional()
        .isIn(["NORMAL", "VIP"]),

    body("startTime")
        .optional()
        .isISO8601(),

    body("endTime")
        .optional()
        .isISO8601(),

    body("prizeTitle")
        .optional()
        .trim()
        .notEmpty()
];

module.exports = {
    createContestValidation,
    updateContestValidation
};