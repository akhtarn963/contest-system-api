const express = require("express");
const router = express.Router();

const participationController = require("./participation.controller");
const authenticate = require("../../middlewares/authenticate");
const validate = require("../../middlewares/validate");

const {contestIdValidation, submitValidation} = require("./participation.validation");

/*
|--------------------------------------------------------------------------
| Join Contest
|--------------------------------------------------------------------------
*/

router.post(
    "/:contestId/join",
    authenticate,
    contestIdValidation,
    validate,
    participationController.joinContest
);

/*
|--------------------------------------------------------------------------
| Contest Questions
|--------------------------------------------------------------------------
*/

router.get(
    "/:contestId/questions",
    authenticate,
    contestIdValidation,
    validate,
    participationController.getContestQuestions
);

/*
|--------------------------------------------------------------------------
| Submit Contest
|--------------------------------------------------------------------------
*/

router.post(
    "/:contestId/submit",
    authenticate,
    contestIdValidation,
    submitValidation,
    validate,
    participationController.submitContest
);

/*
|--------------------------------------------------------------------------
| Leaderboard
|--------------------------------------------------------------------------
*/

router.get(
    "/:contestId/leaderboard",
    authenticate,
    contestIdValidation,
    validate,
    participationController.getLeaderboard
);

/*
|--------------------------------------------------------------------------
| User History
|--------------------------------------------------------------------------
*/

router.get(
    "/history",
    authenticate,
    participationController.getHistory
);

module.exports = router;