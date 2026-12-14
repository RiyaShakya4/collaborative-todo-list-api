# Collaborative To-Do List REST API

A Node.js, Express, and MongoDB REST API for creating, reading, updating, filtering, and deleting tasks.

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman (optional, for testing)

## Setup
1. Extract the project and open its folder in VS Code or a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` in `.env`.
   - Local: `mongodb://127.0.0.1:27017/todo_database`
   - Atlas: paste your own Atlas connection string and replace its username, password, and database name.
5. Start the server:
   ```bash
   npm run dev
   ```
6. Visit `http://localhost:5000/`. A JSON message confirms that the API is running.

## Task fields
- `_id`: MongoDB-generated unique ObjectId
- `title`: required string, trimmed, maximum 100 characters
- `description`: optional string
- `isCompleted`: boolean, defaults to false
- `dueDate`: optional date
- `createdAt`, `updatedAt`: generated automatically by Mongoose timestamps

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?completed=true` | List completed tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update selected fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example POST body
```json
{
  "title": "Complete REST API assignment",
  "description": "Finish code, report, and demonstration",
  "isCompleted": false,
  "dueDate": "2026-12-20T10:00:00.000Z"
}
```

### Example PATCH body
```json
{
  "isCompleted": true
}
```

## Status codes
- `200 OK`: successful read, update, or delete
- `201 Created`: task created
- `400 Bad Request`: invalid input or malformed identifier
- `404 Not Found`: task or route does not exist
- `500 Internal Server Error`: unexpected server-side failure

## Postman
Import `postman_collection.json` into Postman. Set the collection variable `baseUrl` to `http://localhost:5000`. Create a task first, then copy its returned `_id` into the `taskId` collection variable to test GET one, PATCH, and DELETE.

## Important
Do not upload your real `.env` file or database credentials to GitHub. The `.env` file is ignored by Git. This project demonstrates CRUD API functionality; user accounts, authentication, authorization, collaboration permissions, automated tests, rate limiting, and production deployment configuration would be additional work before a real public production launch.
