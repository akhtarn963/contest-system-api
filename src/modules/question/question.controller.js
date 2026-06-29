const questionService = require("./question.service");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");

const createQuestion = asyncHandler(async (req, res) => {

    const question = await questionService.createQuestion(req.body);

    return res.status(201).json(
        new ApiResponse(
            true,
            "Question created successfully",
            question
        )
    );

});

const getQuestionsByContest = asyncHandler(async (req, res) => {

    const questions = await questionService.getQuestionsByContest(
        req.params.contestId
    );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Questions fetched successfully",
            questions
        )
    );

});

const updateQuestion = asyncHandler(async (req, res) => {

    const question = await questionService.updateQuestion(
        req.params.id,
        req.body
    );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Question updated successfully",
            question
        )
    );

});

const deleteQuestion = asyncHandler(async (req, res) => {

    await questionService.deleteQuestion(req.params.id);

    return res.status(200).json(
        new ApiResponse(
            true,
            "Question deleted successfully"
        )
    );

});

module.exports = {
    createQuestion,
    getQuestionsByContest,
    updateQuestion,
    deleteQuestion
};