const jwt = require("jsonwebtoken");
const constants = require("../config/constants");

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        constants.JWT_SECRET,
        {
            expiresIn: constants.JWT_EXPIRES_IN
        }
    );
};

module.exports = generateToken;