# Volunteer Management System

A student full-stack application for the administrative portion of a nonprofit Volunteer Management System. This initial milestone provides authentication and read-only volunteer/opportunity views that the team can expand incrementally.

## Technology stack

- React, React Router, Vite, JavaScript, and plain CSS
- Node.js, Express, Express sessions, and bcrypt
- SQLite via Node's built-in `node:sqlite` module

## Repository structure

```text
client/              React/Vite frontend
server/              Express API
  database/          Schema, connection, seed script, generated local database
  middleware/        Reusable API middleware
  routes/            Authentication and resource routes
docs/                Project documentation
AGENTS.md             Guidance for future Codex work
GITHUB_ISSUES.md      Recommended team backlog
```

## Setup

Install Node.js 22.13+ (Node 24 is also supported), then run from the repository root:

```bash
npm install
npm run install:all
npm run seed
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to the Express server at `http://localhost:3001`.

To create a production frontend bundle without starting the development servers:

```bash
npm run build
```

## Development login

- Username: `admin`
- Password: `admin123`

This is seeded demo data only. The password is hashed in SQLite with bcrypt; the plaintext credential is not stored in source code as an application secret.

## Implemented

- SQLite schema for administrators, volunteers, opportunities, and their many-to-many relationships
- Repeatable development seed data
- Session login, logout, and session-check endpoints
- Authentication middleware protecting resource APIs
- Health endpoint
- Volunteer list/detail API with search and approval-status filters
- Opportunity list/detail API
- Login, dashboard, volunteer list, and opportunity list pages
- Protected frontend routes, basic navigation, empty/error states, and responsive plain CSS
- Explicit HTTP 501 placeholders for future add/edit/delete operations

## Intentionally unfinished

The assignment's opportunity fields were incomplete, so the schema in `server/database/schema.sql` is a documented starter assumption. Add/edit/delete workflows, validation for those mutations, opportunity searching/filtering, match views/logic, production session storage, tests, and deployment are deferred. Automatic matching is explicitly out of scope.

## Recommended Git workflow

1. Choose one issue from `GITHUB_ISSUES.md` and assign it to one teammate.
2. Pull the latest default branch and create a short-lived feature branch such as `feature/add-volunteer`.
3. Make focused commits and avoid mixing unrelated work.
4. Run the seed, server checks, and frontend build before opening a pull request.
5. Request review from at least one teammate; merge only after acceptance criteria pass.

Do not commit generated SQLite databases, dependency folders, `.env` files, or secrets.
