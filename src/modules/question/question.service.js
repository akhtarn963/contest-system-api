const prisma = require("../../config/prisma");
const ApiError = require("../../utils/ApiError");

const createQuestion = async (data) => {

    const contest = await prisma.contest.findUnique({
        where: {
            id: Number(data.contestId)
        }
    });

    if (!contest) {
        throw new ApiError(404, "Contest not found");
    }

    return prisma.question.create({

        data: {

            contestId: Number(data.contestId),

            question: data.question,

            type: data.type,

            marks: Number(data.marks),

            options: {
                create: data.options.map(option => ({
                    optionText: option.optionText,
                    isCorrect: option.isCorrect
                }))
            }

        },

        include: {
            options: true
        }

    });

};

const getQuestionsByContest = async (contestId) => {

    return prisma.question.findMany({

        where: {
            contestId: Number(contestId)
        },

        include: {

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

const updateQuestion = async (id, data) => {

    const question = await prisma.question.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!question) {
        throw new ApiError(404, "Question not found");
    }

    return prisma.question.update({

        where: {
            id: Number(id)
        },

        data: {

            question: data.question,

            type: data.type,

            marks: data.marks

        }

    });

};

const deleteQuestion = async (id) => {

    const question = await prisma.question.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!question) {
        throw new ApiError(404, "Question not found");
    }

    await prisma.option.deleteMany({
        where: {
            questionId: Number(id)
        }
    });

    await prisma.question.delete({
        where: {
            id: Number(id)
        }
    });

    return true;

};

module.exports = {
    createQuestion,
    getQuestionsByContest,
    updateQuestion,
    deleteQuestion
};