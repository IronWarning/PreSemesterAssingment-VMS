# Requirements Notes

## Team Assumptions

1. This is a classroom demonstration and will not contain real personal or sensitive information.
2. A backend is not explicitly required by the supplied use cases. The application therefore uses browser `localStorage` for persistent demo data and `sessionStorage` for the administrator session.
3. Authentication is simulated with the documented demo credentials. It is not production security.
4. The requirements ask to view matches but do not ask the administrator to calculate or manage them. Seeded volunteer-opportunity relationships are displayed in both directions.
5. The complete opportunity schema is not supplied. The application uses name, description, center, location, dates, needed skills, number of volunteers, status, and creation date.
6. The default volunteer filter is `Approved/Pending Approval`. The default opportunity filter is `Most Recent (60 days)`.
7. Closing or canceling a form discards the unsaved React form state. Closing the browser session clears the administrator login while saved demo records remain available.

## Scope Boundary

Automatic matching, volunteer self-service, user registration, role management, reporting, file uploads, deployment infrastructure, and production security are outside the two administrative use cases and are not implemented.
