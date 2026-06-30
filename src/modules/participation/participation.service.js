const prisma = require("../../config/prisma");
const ApiError = require("../../utils/ApiError");

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

const isContestLive = (contest) => {
    const now = new Date();

    return (
        now >= contest.startTime &&
        now <= contest.endTime
    );
};

const getContestOrFail = async (contestId) => {

    contestId = Number(contestId);

    const contest = await prisma.contest.findUnique({
        where: {
            id: contestId
        }
    });

    if (!contest) {
        throw new ApiError(404, "Contest not found");
    }

    return contest;
};

const getParticipant = async (contestId, userId) => {

    return prisma.contestParticipant.findUnique({
        where: {
            contestId_userId: {
                contestId: Number(contestId),
                userId
            }
        }
    });
};

/*
|--------------------------------------------------------------------------
| Join Contest
|--------------------------------------------------------------------------
*/

const joinContest = async (contestId, user) => {

    contestId = Number(contestId);
    const contest = await getContestOrFail(contestId);

    if (new Date() > contest.endTime) {
        throw new ApiError(
            400,
            "Contest has already ended"
        );
    }

    if (
        contest.type === "VIP" &&
        user.role === "USER"
    ) {
        throw new ApiError(
            403,
            "Only VIP users can join this contest"
        );
    }

    const participant = await getParticipant(
        contestId,
        user.id
    );

    if (participant) {
        throw new ApiError(
            400,
            "You have already joined this contest"
        );
    }

    return prisma.contestParticipant.create({

        data: {
            contestId,
            userId: user.id
        }
    });
};

/*
|--------------------------------------------------------------------------
| Get Questions
|--------------------------------------------------------------------------
*/

const getContestQuestions = async (
    contestId,
    userId
) => {

    contestId = Number(contestId);

    const contest = await getContestOrFail(
        contestId
    );

    
    const participant =
        await getParticipant(
            contestId,
            userId
        );

    if (!participant) {
        throw new ApiError(
            403,
            "Please join the contest first"
        );
    }

    if (
        participant.status === "SUBMITTED"
    ) {
        throw new ApiError(
            400,
            "Contest already submitted"
        );
    }

    return prisma.question.findMany({

        where: {
            contestId
        },
        select: {
            id: true,
            question: true,
            type: true,
            marks: true,
            options: {
                select: {
                    id: true,
                    optionText: true
                }
            }
        },

        orderBy: {
            id: "asc"
        }
    });
};

/*
|--------------------------------------------------------------------------
| Calculate Score
|--------------------------------------------------------------------------
*/

const calculateScore = async (contestId, submittedAnswers) => {

    contestId = Number(contestId);
    let totalScore = 0;

    const questions = await prisma.question.findMany({

        where: {
            contestId
        },
        include: {
            options: true
        }
    });

    for (const submitted of submittedAnswers) {

        const question = questions.find(
            q => q.id === Number(submitted.questionId)
        );

        if (!question) {
            throw new ApiError(
                400,
                `Question ${submitted.questionId} does not belong to this contest`
            );
        }

        const validOptionIds = question.options.map(o => o.id);

        const selectedIds = submitted.optionIds
            .map(Number)
            .sort((a, b) => a - b);

        for (const optionId of selectedIds) {

            if (!validOptionIds.includes(optionId)) {
                throw new ApiError(
                    400,
                    `Invalid option selected for question ${question.id}`
                );
            }
        }

        const correctIds = question.options
            .filter(o => o.isCorrect)
            .map(o => o.id)
            .sort((a, b) => a - b);

        const isCorrect =
            JSON.stringify(correctIds) ===
            JSON.stringify(selectedIds);

        if (isCorrect) {
            totalScore += question.marks;
        }
    }

    return totalScore;
};

/*
|--------------------------------------------------------------------------
| Submit Contest
|--------------------------------------------------------------------------
*/

const submitContest = async (
    contestId,
    userId,
    submittedAnswers
) => {

    contestId = Number(contestId);

    if (!submittedAnswers || !submittedAnswers.length) {

        throw new ApiError(
            400,
            "No answers submitted"
        );
    }

    const contest = await getContestOrFail(contestId);

    if (new Date() > contest.endTime) {
        throw new ApiError(
            400,
            "Contest has ended"
        );
    }

    const participant = await getParticipant(
        contestId,
        userId
    );

    if (!participant) {
        throw new ApiError(
            404,
            "Participation not found"
        );
    }

    if (participant.status === "SUBMITTED") {
        throw new ApiError(
            400,
            "Contest already submitted"
        );
    }

    const score = await calculateScore(
        contestId,
        submittedAnswers
    );

    return prisma.$transaction(async (tx) => {
        await tx.answer.deleteMany({
            where: {
                participantId: participant.id
            }
        });

        const answers = [];

        for (const submitted of submittedAnswers) {
            for (const optionId of submitted.optionIds) {

                answers.push({
                    participantId: participant.id,
                    questionId: Number(submitted.questionId),
                    optionId: Number(optionId)
                });
            }
        }

        if (answers.length) {
            await tx.answer.createMany({
                data: answers
            });
        }

        await tx.contestParticipant.update({

            where: {
                id: participant.id
            },
            data: {
                score,
                submittedAt: new Date(),
                status: "SUBMITTED"
            }
        });

        return {
            score,
            status: "SUBMITTED"
        };
    });
};

/*
|--------------------------------------------------------------------------
| Leaderboard
|--------------------------------------------------------------------------
*/

const getLeaderboard = async (contestId) => {

    contestId = Number(contestId);
    const contest = await getContestOrFail(contestId);

    const leaderboard = await prisma.contestParticipant.findMany({

        where: {
            contestId,
            status: "SUBMITTED"
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            }
        },

        orderBy: [
            {
                score: "desc"
            },
            {
                submittedAt: "asc"
            }
        ]
    });

    /*
    |--------------------------------------------------------------------------
    | Award Prize
    |--------------------------------------------------------------------------
    */

    if (
        leaderboard.length &&
        new Date() > contest.endTime
    ) {

        const existingPrize =
            await prisma.prize.findUnique({
                where: {
                    contestId
                }
            });

        if (!existingPrize) {
            const winner = leaderboard[0];

            await prisma.prize.create({
                data: {
                    contestId,
                    winnerId: winner.userId,
                    prizeName: contest.prizeTitle
                }
            });
        }
    }

    return leaderboard.map((participant, index) => ({

        rank: index + 1,
        user: participant.user,
        score: participant.score,
        submittedAt: participant.submittedAt
    }));
};

/*
|--------------------------------------------------------------------------
| User History
|--------------------------------------------------------------------------
*/

const getHistory = async (userId) => {

    const participatedContests =
        await prisma.contestParticipant.findMany({
            where: {
                userId,
                status: "SUBMITTED"
            },
            include: {
                contest: true
            },
            orderBy: {
                submittedAt: "desc"
            }
        });


    const inProgressContests =
        await prisma.contestParticipant.findMany({

            where: {
                userId,
                status: "IN_PROGRESS"
            },
            include: {
                contest: true
            },
            orderBy: {
                startedAt: "desc"
            }
        });

    const prizesWon =
        await prisma.prize.findMany({
            where: {
                winnerId: userId
            },
            include: {
                contest: {
                    select: {
                        id: true,
                        name: true,
                        prizeTitle: true
                    }
                }
            },
            orderBy: {
                awardedAt: "desc"
            }
        });

    return {
        participatedContests,
        inProgressContests,
        prizesWon
    };
};

module.exports = {
    joinContest,
    getContestQuestions,
    submitContest,
    getLeaderboard,
    getHistory
};