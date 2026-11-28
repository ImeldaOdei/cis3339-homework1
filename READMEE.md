# Student Management System – CIS 3339 Homework 1

## Project Overview

This project creates the original Student Management System from HTML, JavaScript, and JSON file storage to a full-stack application using Vue 3, Node.js, Express, and MongoDB.

## Technologies Used

- Vue 3 Composition API
- Vue Router
- Pinia
- Axios
- Node.js
- Express
- MongoDB Community Edition 7.0.48
- Vite

## Application Features

- Add, search, display, and delete students.
- Add, list, and delete courses.
- Enroll students in courses.
- View course rosters.
- Prevent duplicate students, courses, and enrollments.
- Validate required fields.
- Remove related enrollments when students or courses are deleted.
- Store and retrieve data using MongoDB.

## Prerequisites

- Node.js and npm
- MongoDB Community Edition
- A modern web browser

## Environment Configuration

The backend `.env` file contains:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

The required database collections and indexes are automatically initialized when the backend starts.

## Installation

From the project root directory:

```bash
cd backend
npm install
cd ../frontend-vue
npm install
```

## Production Build

From the `frontend-vue` directory:

```bash
npm run build
```

## Start MongoDB

For a manual MongoDB installation on an Intel Mac, run:

```bash
mkdir -p ~/mongodb/data
~/mongodb/mongodb-macos-x86_64-7.0.48/bin/mongod --dbpath ~/mongodb/data
```

Adjust the executable path if MongoDB is installed in a different location.

For a Homebrew installation of MongoDB 7.0, run:

```bash
brew services start mongodb-community@7.0
```

Keep MongoDB running while using the application.

## Start the Application

Open a separate terminal. From the project root directory, run:

```bash
cd backend
npm start
```

Open the following URL in your browser:

http://localhost:3000

## Testing Status

The Vue production build completed successfully without compilation errors. The Express backend successfully connected to MongoDB Community Edition 7.0.48 and started on port 3000.

## Database Integrity

Unique MongoDB data prevents duplicate student IDs, course IDs, and enrollments. The backend validates student and course references before creating enrollments and removes related enrollment records when a student or course is deleted.