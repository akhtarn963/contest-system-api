const { body } = require("express-validator");

const createQuestionValidation = [

    body("contestId")
        .isInt({ min: 1 })
        .withMessage("Valid contest id is required"),

    body("question")
        .trim()
        .notEmpty()
        .withMessage("Question is required"),

    body("type")
        .isIn(["SINGLE", "MULTI", "BOOLEAN"])
        .withMessage("Invalid question type"),

    body("marks")
        .isInt({ min: 1 })
        .withMessage("Marks must be greater than 0"),

    body("options")
        .isArray({ min: 2 })
        .withMessage("Minimum two options are required")

];

const updateQuestionValidation = [

    body("question").optional().trim().notEmpty(),

    body("type")
        .optional()
        .isIn(["SINGLE", "MULTI", "BOOLEAN"]),

    body("marks")
        .optional()
        .isInt({ min: 1 })

];

module.exports = {
    createQuestionValidation,
    updateQuestionValidation
};