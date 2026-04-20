# Caseworker Task Manager

A simple task management system built for the DTS Developer Technical Test. The application allows caseworkers to create, view, update, and delete tasks through a user-friendly interface backed by a REST API.

---

## Overview

This project demonstrates the ability to design and build a full-stack application using modern web technologies. It includes a REST API, database integration, validation, error handling, and a responsive frontend interface.

The system is designed to help caseworkers efficiently manage their tasks by providing a clear and simple workflow.

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite
- Zod (validation)
- Vitest (unit testing)
- React Testing Library

---

## Features

### Backend API

- Create a task
- Retrieve all tasks
- Retrieve a task by ID
- Update task status
- Delete a task
- Input validation using Zod
- Structured error handling with appropriate HTTP responses
- Data persistence using SQLite

### Frontend Application

- Create tasks via a form
- View all tasks in a structured list
- Update task status via dropdown
- Delete tasks
- Filter tasks by status
- Visual indicators for overdue tasks
- Loading, error, and empty states
- Responsive and accessible UI

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root of the project:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Generate Prisma client and run migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 4. Run the development server

```bash
npm run dev
```

The application will be available at:

```bash
http://localhost:3000
```

---

## Running Tests

```bash
npm run test
```

---

## API Endpoints

### Create Task

`POST /api/tasks`

#### Request

```json
{
  "title": "Review case documents",
  "description": "Check all attached evidence",
  "status": "TODO",
  "dueDate": "2026-04-21T10:00:00.000Z"
}
```

#### Response

```json
{
  "id": "clxxxxxx",
  "title": "Review case documents",
  "description": "Check all attached evidence",
  "status": "TODO",
  "dueDate": "2026-04-21T10:00:00.000Z",
  "createdAt": "2026-04-20T11:00:00.000Z",
  "updatedAt": "2026-04-20T11:00:00.000Z"
}
```

---

### Retrieve All Tasks

`GET /api/tasks`

#### Response

```json
[
  {
    "id": "clxxxxxx",
    "title": "Review case documents",
    "description": "Check all attached evidence",
    "status": "TODO",
    "dueDate": "2026-04-21T10:00:00.000Z",
    "createdAt": "2026-04-20T11:00:00.000Z",
    "updatedAt": "2026-04-20T11:00:00.000Z"
  }
]
```

---

### Retrieve Task by ID

`GET /api/tasks/:id`

#### Response

```json
{
  "id": "clxxxxxx",
  "title": "Review case documents",
  "description": "Check all attached evidence",
  "status": "TODO",
  "dueDate": "2026-04-21T10:00:00.000Z",
  "createdAt": "2026-04-20T11:00:00.000Z",
  "updatedAt": "2026-04-20T11:00:00.000Z"
}
```

---

### Update Task Status

`PATCH /api/tasks/:id/status`

#### Request

```json
{
  "status": "DONE"
}
```

#### Response

```json
{
  "id": "clxxxxxx",
  "title": "Review case documents",
  "description": "Check all attached evidence",
  "status": "DONE",
  "dueDate": "2026-04-21T10:00:00.000Z",
  "createdAt": "2026-04-20T11:00:00.000Z",
  "updatedAt": "2026-04-20T11:05:00.000Z"
}
```

---

### Delete Task

`DELETE /api/tasks/:id`

#### Response

```json
{
  "message": "Task deleted successfully"
}
```

---

## Validation and Error Handling

- All inputs are validated using Zod schemas
- Required fields are enforced (e.g. title, due date)
- Status values are restricted to valid enum values
- API responses include appropriate HTTP status codes:
  - `400 Bad Request` for validation errors
  - `404 Not Found` for missing resources
  - `500 Internal Server Error` for unexpected issues

---

## Design Considerations

This solution focuses on:

- Clear and maintainable code structure
- Separation of concerns between frontend and backend logic
- Simple, user-friendly UI
- Handling real-world scenarios such as empty states and errors
- Avoiding unnecessary complexity while meeting all requirements

---

## Future Improvements

Potential enhancements could include:

- Editing full task details after creation
- Sorting tasks by due date or status
- Pagination for larger datasets
- User authentication and task ownership
- Persistent filters and query parameters
- Containerised setup using Docker

---

## Notes

This project is intentionally scoped to meet the requirements of the technical challenge while demonstrating practical development approaches and best practices.