# Task Manager

A full-stack Task Manager application built using React, Node.js, Express, and PostgreSQL. It allows users to create, view, update, delete, and filter tasks through a responsive dashboard.

## Features

- Add new tasks with a title and description.
- View all tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by All, Pending, and Completed.
- Form validation and error handling.
- PostgreSQL database integration.
- Responsive dashboard layout.

## Technologies Used

**Frontend**
- React
- JavaScript
- CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## Prerequisites

Install the following before running the project:

- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

## Database Setup

1. Open PostgreSQL or pgAdmin.
2. Create a database named `task_manager`.
3. Open the Query Tool for that database.
4. Run the SQL commands from `server/schema.sql`.

The schema creates the `tasks` table.

## Environment Variables

Create a `.env` file inside the `server` folder.

Add the following variables with your own PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_NAME=task_manager
```

**Important:** Never upload your actual `.env` file or database password to GitHub.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/khushihanagandi2005-lgtm/Task-Manager.git
cd Task-Manager
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Set up the backend

```bash
cd server
npm install
```

Create the `server/.env` file as explained above.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/db-test` | Test database connection |

## Known Limitations

- The application does not currently include user authentication.
- Tasks are stored in a single shared database.
- Search and pagination are not currently implemented.
- The application requires a running PostgreSQL database and backend server.

## Project Structure

```text
task-manager/
├── client/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── server/
│   ├── server.js
│   ├── db.js
│   ├── schema.sql
│   └── .env
├── .gitignore
├── package.json
└── README.md
```

## Screenshots

Screenshots of the application will be added here.

## Author

Developed as a full-stack learning project.