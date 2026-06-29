const express = require("express");

const router = express.Router();

const contestController = require("./contest.controller");

const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const validate = require("../../middlewares/validate");

const {
    createContestValidation,
    updateContestValidation
} = require("./contest.validation");

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createContestValidation,
    validate,
    contestController.createContest
);

router.get(
    "/",
    contestController.getAllContests
);

router.get(
    "/:id",
    contestController.getContestById
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateContestValidation,
    validate,
    contestController.updateContest
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    contestController.deleteContest
);

module.exports = router;