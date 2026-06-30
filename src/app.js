const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require("./modules/auth/auth.routes");
const contestRoutes = require("./modules/contest/contest.routes");
const questionRoutes = require("./modules/question/question.routes");
const participationRoutes = require("./modules/participation/participation.routes");
const { apiLimiter } = require("./middlewares/rateLimiter");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(apiLimiter);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Contest System API is running'
    });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/contests", contestRoutes);
app.use("/api/v1/questions", questionRoutes);
app.use("/api/v1/participations", participationRoutes);

app.use(errorHandler);

module.exports = app;