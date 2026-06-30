const participationService = require("./participation.service");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");

const joinContest = asyncHandler(async (req, res) => {
    const participant =
        await participationService.joinContest(
            req.params.contestId,
            req.user
        );

    return res.status(201).json(
        new ApiResponse(
            true,
            "Contest joined successfully",
            participant
        )
    );
});

const getContestQuestions = asyncHandler(async (req, res) => {
    const questions =
        await participationService.getContestQuestions(
            req.params.contestId,
            req.user.id
        );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Questions fetched successfully",
            questions
        )
    );
});

const submitContest = asyncHandler(async (req, res) => {
    const result =
        await participationService.submitContest(
            req.params.contestId,
            req.user.id,
            req.body.answers
        );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Contest submitted successfully",
            result
        )
    );
});

const getLeaderboard = asyncHandler(async (req,res)=>{

    const leaderboard =
        await participationService.getLeaderboard(
            req.params.contestId
        );

    return res.status(200).json(
        new ApiResponse(
            true,
            "Leaderboard fetched successfully",
            leaderboard
        )
    );
});

const getHistory = asyncHandler(async(req,res)=>{

    const history =
        await participationService.getHistory(
            req.user.id
        );

    return res.status(200).json(
        new ApiResponse(
            true,
            "History fetched successfully",
            history
        )
    );
});

module.exports = {
    joinContest,
    getContestQuestions,
    submitContest,
    getLeaderboard,
    getHistory
};