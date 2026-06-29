const express = require("express");

const router = express.Router();

const questionController = require("./question.controller");

const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const validate = require("../../middlewares/validate");

const {
    createQuestionValidation,
    updateQuestionValidation
} = require("./question.validation");

/*
|--------------------------------------------------------------------------
| Admin APIs
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createQuestionValidation,
    validate,
    questionController.createQuestion
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateQuestionValidation,
    validate,
    questionController.updateQuestion
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    questionController.deleteQuestion
);

/*
|--------------------------------------------------------------------------
| User APIs
|--------------------------------------------------------------------------
*/

router.get(
    "/contest/:contestId",
    authenticate,
    questionController.getQuestionsByContest
);

module.exports = router;