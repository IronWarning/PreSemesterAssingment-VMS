# Volunteer Management System

This project implements the administrative volunteer and opportunity use cases for the CIS 4327 Pre-Semester Team Project Assignment.

## Architecture Decision

The team selected a frontend-only JavaScript implementation for this assignment demonstration:

- React and Vite provide the user interface.
- Browser `localStorage` persists volunteers, opportunities, and their matches between page refreshes.
- Browser `sessionStorage` represents the administrator's login session and is cleared when the browser session ends.
- The administrator login is simulated for demonstration purposes.

This design is intentionally limited to a classroom demonstration. It must not be used for real volunteer records, passwords, Social Security information, or other sensitive data.

## Setup

Requirements: a current version of Node.js and npm.

From the project root:

```bash
npm run install:all
npm run dev
```

Open `http://localhost:5173`.

To verify a production build:

```bash
npm test
npm run build
npm start
```

## Demo Login

```text
Username: admin
Password: admin123
```

## Implemented Features

- Administrator login, logout, session handling, and protected pages
- Administrator dashboard with links to both management areas
- Volunteer list with the required default and approval-status filters
- Volunteer search by name, username, or email
- Add and edit volunteer forms containing all profile fields from the assignment
- Required-field, email, username-uniqueness, and approval-status validation
- Opportunity list and keyword search
- Most Recent (60 days), By Center, and All opportunity filters
- Add, edit, and delete opportunity workflows with validation and confirmation
- Volunteer-to-opportunity and opportunity-to-volunteer match views
- Clear empty, validation, success, and invalid-login messages
- Cancel behavior that discards unsaved form changes
- Demo-data reset for repeatable presentations
- Responsive layout for desktop and smaller screens

## Opportunity Field Assumption

The assignment does not specify the complete opportunity record. The team uses name, description, center, location, start date, end date, skills needed, number of volunteers needed, status, and creation date.

## Suggested Demonstration

1. Attempt an incorrect login, then log in with the demo credentials.
2. Open Volunteers and demonstrate search and several approval filters.
3. Add a volunteer, attempt invalid input, save valid input, then edit the record.
4. View a seeded volunteer's opportunity matches.
5. Open Opportunities and demonstrate keyword, recent, and center filtering.
6. Add and edit an opportunity, cancel an edit, and delete a record with confirmation.
7. View a seeded opportunity's volunteer matches.
8. Log out and confirm protected pages return to login.

Use **Reset Demo Data** on the dashboard to restore the original records.

## Project Structure

```text
client/                 React application
client/src/data/        Browser storage, validation, and demo data
client/src/components/  Shared dialogs and forms
client/src/pages/       Login, dashboard, volunteer, and opportunity pages
docs/                   Requirements decisions
```
