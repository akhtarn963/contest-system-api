# Contest Participation System API

A RESTful API built with **Node.js**, **Express.js**, **Prisma ORM**, and **MySQL** for managing online contests. The system supports role-based access, contest participation, automatic scoring, leaderboards, and prize management.

---

## Features

- JWT Authentication
- Role-based Authorization (Admin, VIP, User)
- Contest Management
- Question Management
- Contest Participation
- Automatic Score Calculation
- Leaderboard
- Prize Awarding
- Contest History
- Rate Limiting
- Input Validation
- Error Handling

---

## Technology Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL
- JWT Authentication
- bcrypt
- Express Validator
- Express Rate Limit

---

## Project Structure

```
src
│
├── config
├── middlewares
├── modules
│   ├── auth
│   ├── contest
│   ├── participation
│   ├── profile
│   ├── question
│   └── user
│
├── routes
├── utils
└── app.js

prisma
│
├── schema.prisma
└── migrations
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/akhtarn963/contest-system-api.git>
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=3000

DATABASE_URL="mysql://root:password@localhost:3306/contest_system"

JWT_SECRET=your_jwt_secret

JWT_EXPIRES_IN=1d
```

---

## Database Setup

Run Prisma migrations

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
```

(Optional)

Open Prisma Studio

```bash
npx prisma studio
```

Database schema is managed using Prisma Migrations. The prisma/migrations directory contains all migration scripts required to set up the database.

---

## Run Application

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# Authentication

All protected APIs require a JWT token.

Header

```
Authorization: Bearer <token>
```

---

# User Roles

| Role | Permissions |
|------|-------------|
| Admin | Manage contests and questions, access all contests |
| VIP | Participate in VIP and Normal contests |
| User | Participate only in Normal contests |
| Guest | View contests only (cannot participate) |

---

# Contest Types

- Normal Contest
- VIP Contest

---

# Question Types

- Single Select
- Multi Select
- True / False

---

# API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/auth/register |
| POST | /api/v1/auth/login |

---

## Profile

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/profile |

---

## Contests

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/contests |
| GET | /api/v1/contests |
| GET | /api/v1/contests/:id |
| PUT | /api/v1/contests/:id |
| DELETE | /api/v1/contests/:id |

---

## Questions

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/questions |
| GET | /api/v1/questions |
| GET | /api/v1/questions/:id |
| PUT | /api/v1/questions/:id |
| DELETE | /api/v1/questions/:id |

---

## Participation

### Join Contest

```
POST /api/v1/participations/:contestId/join
```

### Get Contest Questions

```
GET /api/v1/participations/:contestId/questions
```

### Submit Contest

```
POST /api/v1/participations/:contestId/submit
```

Example Request

```json
{
    "answers": [
        {
            "questionId": 1,
            "optionIds": [2]
        },
        {
            "questionId": 2,
            "optionIds": [5, 6]
        }
    ]
}
```

---

### Leaderboard

```
GET /api/v1/participations/:contestId/leaderboard
```

---

### User History

```
GET /api/v1/participations/history
```

---

# Score Calculation

- Correct answer = Marks awarded
- Incorrect answer = 0 Marks
- Multi-select questions require an exact match of all correct options
- Final score is calculated after contest submission

---

# Leaderboard

Participants are ranked based on:

1. Highest Score
2. Earliest Submission Time (Tie Breaker)

After the contest ends, the highest-ranked participant is awarded the contest prize.

---

# Rate Limiting

Global API Rate Limit

- 100 requests per 15 minutes

Login API Rate Limit

- 5 requests per 15 minutes

---

# Validation

The application validates:

- Required fields
- Email format
- Password length
- Contest existence
- Question existence
- Valid option selection
- Duplicate contest participation
- Duplicate submissions

---

# Error Handling

Standard API Response

```json
{
    "success": false,
    "message": "Error message"
}
```

Success Response

```json
{
    "success": true,
    "message": "Success",
    "data": {}
}
```

---

# Database

Database tables include:

- User
- Contest
- Question
- Option
- ContestParticipant
- Answer
- Prize

---

# Postman Collection

Import the provided Postman Collection to test all endpoints.

---

# Author

Developed by Akhtar Nawaz