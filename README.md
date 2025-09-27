# TypeScript To-Do List CLI Application

A command-line interface (CLI) task management application built with TypeScript and MongoDB.

## Features

- ✨ Create new tasks
- 📝 List all tasks
- ✅ Mark tasks as completed
- 🗑️ Delete tasks
- 💾 Persistent storage using MongoDB

## Prerequisites

- Node.js
- MongoDB installed and running locally
- TypeScript

## Installation

1. Clone the repository:

```bash
git clone [your-repository-url]
```

2. Install dependencies:

```bash
npm install
```

3. Make sure MongoDB is running locally on port 27017

## Usage

1. Start the application:

```bash
npm start
```

2. Use the interactive CLI menu to:
   - Add new tasks
   - View all tasks
   - Mark tasks as complete
   - Delete tasks
   - Exit the application

## Project Structure

```
src/
  ├── index.ts        # Main application entry point
  ├── task.ts         # Task model definition
  └── taskManager.ts  # Task management logic and database operations
```

## Database

The application uses MongoDB as its database, connecting to:

- Database URL: `mongodb://localhost:27017/ToDoDB`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
