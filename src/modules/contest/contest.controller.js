const contestService = require("./contest.service");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");

const createContest = asyncHandler(async (req, res) => {

    const contest = await contestService.createContest(
        req.body,
        req.user.id
    );

    return res.status(201).json(
        new ApiResponse(
            true,
            "Contest created successfully",
            contest
        )
    );

});

const getAllContests = asyncHandler(async (req, res) => {

    const contests = await contestService.getAllContests();

    return res.status(200).json(
        new ApiResponse(
            true,
            "Contests fetched successfully",
            contests
        )
    );

});

const getContestById = asyncHandler(async (req, res) => {

    const contest = await contestService.getContestById(
        req.params.id
    );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Contest fetched successfully",
            contest
        )
    );

});

const updateContest = asyncHandler(async (req, res) => {

    const contest = await contestService.updateContest(
        req.params.id,
        req.body
    );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Contest updated successfully",
            contest
        )
    );

});

const deleteContest = asyncHandler(async (req, res) => {

    await contestService.deleteContest(req.params.id);

    return res.status(200).json(
        new ApiResponse(
            true,
            "Contest deleted successfully"
        )
    );

});

module.exports = {
    createContest,
    getAllContests,
    getContestById,
    updateContest,
    deleteContest
};