const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require("./modules/auth/auth.routes");
const contestRoutes = require("./modules/contest/contest.routes");
const questionRoutes = require("./modules/question/question.routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Contest System API is running'
    });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/contests", contestRoutes);
app.use("/api/v1/questions", questionRoutes);

app.use(errorHandler);

module.exports = app;