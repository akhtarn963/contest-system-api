const { param, body } = require("express-validator");


const contestIdValidation = [
    param("contestId")
        .isInt({min:1})
        .withMessage("Invalid contest id")
];


const submitValidation = [
    body("answers")
        .isArray({min:1})
        .withMessage("Answers are required"),

    body("answers.*.questionId")
        .isInt({min:1})
        .withMessage("Invalid question id"),

    body("answers.*.optionIds")
        .isArray({min:1})
        .withMessage("Option ids required")
];


module.exports = {
    contestIdValidation,
    submitValidation
};