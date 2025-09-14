# Auth Bearer Token Project (Node + Express + Mongoose + JWT)

## Overview
Simple demonstration of user authentication and authorization using Bearer JWT tokens.
Follows MVC pattern (models, controllers, routes).

## Features
- User registration with hashed password (bcrypt)
- User login with JWT generation
- Protected route using Bearer token middleware
- Validation using express-validator

## Setup
1. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET).
2. Install dependencies:
   ```
   npm install
   ```
3. Run:
   ```
   npm run dev
   ```

## API Endpoints (summary)
- `POST /api/auth/register` — register user. Body: `{ username, email, password }`
- `POST /api/auth/login` — login. Body: `{ email, password }`. Response: `{ token }`
- `GET /api/user/me` — protected. Header: `Authorization: Bearer <token>`. Response: `{ user }`

## Postman Collection
A sample Postman collection `postman_collection.json` is included in the project root.

## Notes
- This is a starter template; in production do better error handling, rate limiting, secure config, and refresh tokens.
