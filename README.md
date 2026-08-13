# Volunteer Management System

This project is the administrative portion of a Volunteer Management System created for the CIS 4327 Pre-Semester Assignment. It provides a starting point for managing volunteers and volunteer opportunities.

## Technology Stack

- React and Vite
- JavaScript
- Node.js and Express.js
- SQLite
- React Router
- Express Session
- bcrypt

## Project Structure

```text
client/    React frontend
server/    Express API and SQLite database
docs/      Project documentation
```

## Requirements

- Node.js 22.13 or newer
- npm

## Setup

Run these commands from the project root:

```bash
npm install
npm run install:all
npm run seed
npm run dev
```

Open the application at `http://localhost:5173`.

The Express API runs at `http://localhost:3001`.

## Development Login

```text
Username: admin
Password: admin123
```

This account is for development and demonstration only.

## Current Features

- Administrator login and logout
- Session-protected pages and API routes
- Administrator dashboard
- Volunteer list, search, and approval-status filters
- Opportunity list
- Seeded development data

## Available Commands

```bash
npm run install:all  # Install client and server dependencies
npm run seed         # Reset and seed the local database
npm run dev          # Start the frontend and backend
npm run build        # Build the React frontend
npm start            # Start only the Express server
```

## Planned Features

- Add and edit volunteers
- Add, edit, and delete opportunities
- Opportunity search and filters
- Volunteer and opportunity match views
- Automated testing

## Project Notes

- Generated SQLite database files, `node_modules`, `.env` files, and build output should not be committed.
- The opportunity schema is a starter model because the assignment does not provide a complete list of opportunity fields.
