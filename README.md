# Task Manager Backend

## Overview

This is the backend service for the Task Manager application. It provides a REST API to create, read, update, and delete tasks.

The backend is built with Node.js and Express, and uses MySQL (TiDB compatible) as the database.

---

## Tech Stack

* Node.js
* Express
* MySQL (TiDB Cloud)
* TypeScript

---


## API Routes

The backend exposes a simple REST API to manage tasks.

### 1. Get All Tasks

**GET /tasks**

Returns a list of all tasks.

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Sample Task",
      "completed": false,
      "created_at": "2026-04-10T10:00:00Z"
    }
  ]
}
```

---

### 2. Create Task

**POST /tasks**

Creates a new task.

**Request Body:**

```json
{
  "title": "New Task"
}
```

**Validation:**

* Title must not be empty

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "New Task",
    "completed": false,
    "created_at": "2026-04-10T10:05:00Z"
  }
}
```

---

### 3. Mark Task as Completed

**PATCH /tasks/:id**

Marks a task as completed.

**Params:**

* `id` (number)

**Response:**

```json
{
  "success": true,
  "message": "Task marked as completed"
}
```

---

### 4. Delete Task

**DELETE /tasks/:id**

Deletes a task.

**Params:**

* `id` (number)

**Response:**

```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```



---

## Project Structure

```bash
src/
 ├── controllers/
 ├── routes/
 ├── db/
 ├── index.ts
```

---

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

---

## Environment Configuration

Create a `.env` file in the root of the backend:

```env
DB_HOST=your_host
DB_PORT=4000
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=your_database
NODE_ENV=production
```

---

## Run the Server

```bash
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## Database

The application uses a single table:

### tasks

| Field      | Type     |
| ---------- | -------- |
| id         | number   |
| title      | string   |
| completed  | boolean  |
| created_at | datetime |

---

## Features

* RESTful API design
* Input validation
* Consistent JSON responses
* Error handling
* Database connection pooling

---

## Notes

* The backend is intentionally kept simple to match the assignment scope.
* No authentication is implemented.
* Focus was on clean structure and correct API behavior.

---

## Author

Rohit Sawant
