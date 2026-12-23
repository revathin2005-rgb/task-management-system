# Task Management System API

A RESTful Task Management API built using Node.js, Express.js, MongoDB and Mongoose. This project helps users create, view, update, delete, search, filter and sort tasks efficiently.

## Features

- Create a new task
- Get all tasks
- Get a single task by ID
- Update an existing task
- Delete a task
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- Postman
- Git and GitHub

## Project Structure

```text
task-management-system/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/revathin2005-rgb/task-management-system.git
```

### 2. Navigate to the project folder

```bash
cd task-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```
For local development, configure MongoDB Atlas or a local MongoDB connection string in the .env file.

Make sure MongoDB is running locally.

### 5. Start the development server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:5001
```

## React Frontend

The complete React frontend is located in [`frontend`](./frontend). It uses
Vite, React Router, Axios, and Lucide icons and connects to the real Express API.

### Frontend setup

From the repository root:

```bash
cd frontend
npm install
cp .env.example .env
```

Set `VITE_API_URL` in `frontend/.env` to the backend origin:

```env
VITE_API_URL=http://localhost:5001
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

For a separately deployed frontend, set `VITE_API_URL` to the production backend
URL. Configure the backend `FRONTEND_URL` environment variable with the
comma-separated frontend origin(s), for example:

```env
FRONTEND_URL=https://your-taskflow.vercel.app
```

The frontend includes a `vercel.json` SPA rewrite for direct route navigation.

### Frontend build

```bash
cd frontend
npm run build
npm run preview
```

## Task Model

| Field | Description |
|---|---|
| title | Required task title |
| description | Optional task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Optional due date |
| createdAt | Automatically generated |
| updatedAt | Automatically updated |

## API Endpoints

Local Base URL: http://localhost:5001

Production Base URL: https://task-management-system-kd2a.onrender.com

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Get task statistics |

## Filtering, Searching and Sorting

### Filter by status

```text
GET /api/tasks?status=Pending
```

### Filter by priority

```text
GET /api/tasks?priority=High
```

### Search by title

```text
GET /api/tasks?search=React
```

### Sort by creation date

```text
GET /api/tasks?sort=createdAt
```

### Sort by due date

```text
GET /api/tasks?sort=dueDate
```

### Combine filters

```text
GET /api/tasks?status=Pending&priority=High
```

## Example Request

Create a task using POST `/api/tasks`:

```json
{
  "title": "Learn React",
  "description": "Practice React hooks",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-25"
}
```

## Error Handling

The API includes error handling for invalid task IDs, missing required fields, invalid input values and other server errors.

## Testing

API endpoints can be tested using Postman.

## Deployment

The API is deployed on Render and uses MongoDB Atlas.

Live API URL:
https://task-management-system-kd2a.onrender.com

Health Check:
https://task-management-system-kd2a.onrender.com/api/health

Get All Tasks:
https://task-management-system-kd2a.onrender.com/api/tasks

## Future Improvements

- User authentication
- Frontend dashboard

## AI Assistance

AI tools were used as learning and development assistance during this project. The code was reviewed, tested and understood as part of the development process.

## Author

**Revathi N**

GitHub: https://github.com/revathin2005-rgb

## License

This project is developed for educational purposes.
