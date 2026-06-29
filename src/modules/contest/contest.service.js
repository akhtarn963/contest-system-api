const prisma = require("../../config/prisma");
const ApiError = require("../../utils/ApiError");

const createContest = async (data, userId) => {

    return prisma.contest.create({
        data: {
            name: data.name,
            description: data.description,
            type: data.type,
            startTime: new Date(data.startTime),
            endTime: new Date(data.endTime),
            prizeTitle: data.prizeTitle,
            prizeDescription: data.prizeDescription,
            createdBy: userId
        }
    });

};

const getAllContests = async () => {

    return prisma.contest.findMany({
        include: {
            creator: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    });

};

const getContestById = async (id) => {

    const contest = await prisma.contest.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            creator: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            questions: true
        }
    });

    if (!contest) {
        throw new ApiError(404, "Contest not found");
    }

    return contest;

};

const updateContest = async (id, data) => {

    const contest = await prisma.contest.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!contest) {
        throw new ApiError(404, "Contest not found");
    }

    return prisma.contest.update({
        where: {
            id: Number(id)
        },
        data: {
            ...data,
            startTime: data.startTime ? new Date(data.startTime) : undefined,
            endTime: data.endTime ? new Date(data.endTime) : undefined
        }
    });

};

const deleteContest = async (id) => {

    const contest = await prisma.contest.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!contest) {
        throw new ApiError(404, "Contest not found");
    }

    await prisma.contest.delete({
        where: {
            id: Number(id)
        }
    });

    return true;

};

module.exports = {
    createContest,
    getAllContests,
    getContestById,
    updateContest,
    deleteContest
};