# To-Do List REST API

This project is a backend REST API for managing tasks using Node.js, Express.js, and MongoDB.

## Features

- Create a new task
- View all tasks
- View a single task by ID
- Update an existing task
- Delete a task
- Filter tasks by completion status
- Store task information in MongoDB

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon
- dotenv

## Task Fields

| Field | Type | Description |
|---|---|---|
| title | String | Required task title |
| description | String | Task description |
| isCompleted | Boolean | Completion status (default: false) |
| dueDate | Date | Task due date |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

### Filter Tasks

Use the following query to filter tasks:

- `/api/tasks?completed=true`
- `/api/tasks?completed=false`

## Installation

1. Install Node.js.
2. Clone this repository.
3. Install dependencies:

   `npm install`

4. Create a `.env` file in the project root.
5. Add your MongoDB connection string:

   `MONGO_URI=your_mongodb_connection_string`

## Run the Project

For development:

`npm run dev`

For normal execution:

`npm start`

The server runs on port 5000.

## Database

MongoDB is used to store task information. Mongoose is used to define the task schema and communicate with the database.

## Author

Shreya Magar