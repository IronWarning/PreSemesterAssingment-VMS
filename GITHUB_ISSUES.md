# Recommended GitHub Issue Backlog

Each item is intended to become one focused GitHub issue.

## 1. Project initialization
**Goal:** Establish the client/server workspace and shared scripts.  
**Acceptance criteria:** Root install/dev/build scripts work; React and Express use the documented ports; Vite proxies `/api`.

## 2. Database setup
**Goal:** Create and document the SQLite schema and seed workflow.  
**Acceptance criteria:** All four tables exist with keys/constraints; seed produces demo records and relationships; generated DB files are ignored.

## 3. Authentication
**Goal:** Provide administrator session authentication.  
**Acceptance criteria:** Login uses bcrypt; invalid credentials return 401; session and logout work; protected routes reject anonymous requests.

## 4. Admin dashboard
**Goal:** Provide the authenticated administrator landing page.  
**Acceptance criteria:** Page has Volunteer and Opportunity actions; unauthenticated users are redirected to login.

## 5. Volunteer API
**Goal:** Complete volunteer read endpoints.  
**Acceptance criteria:** List/detail return appropriate safe fields; missing IDs return 404; endpoints require authentication.

## 6. Volunteer list
**Goal:** Display volunteers from the API.  
**Acceptance criteria:** Required columns render seeded data; loading, error, and empty states are readable.

## 7. Volunteer search
**Goal:** Search volunteers by name, username, or email.  
**Acceptance criteria:** Search is case-insensitive, combinable with status, and clearly reports no matches.

## 8. Volunteer filters
**Goal:** Support every required approval filter.  
**Acceptance criteria:** Six filter choices produce correct results; default is Approved/Pending Approval; invalid API filters return 400.

## 9. Add Volunteer
**Goal:** Build the add-volunteer form and POST endpoint.  
**Acceptance criteria:** All required profile fields are represented; save persists; cancel persists nothing and returns to the previous view.

## 10. Edit Volunteer
**Goal:** Build the edit workflow and PUT endpoint.  
**Acceptance criteria:** Existing values load; valid changes persist; cancel discards changes; navigation returns to the prior list state.

## 11. Volunteer validation
**Goal:** Validate volunteer mutations on the server and explain errors in the UI.  
**Acceptance criteria:** Required fields/status/email are checked; usernames remain unique; bad input returns 400 without partial writes.

## 12. Opportunity API
**Goal:** Confirm the assumed schema and complete opportunity read endpoints.  
**Acceptance criteria:** Team records its schema decision; list/detail work; missing IDs return 404; routes are protected.

## 13. Opportunity list
**Goal:** Display opportunity summaries.  
**Acceptance criteria:** Required columns render; loading, error, and empty states are present; dates are readable.

## 14. Opportunity search
**Goal:** Search opportunity name and keywords.  
**Acceptance criteria:** API accepts `search`; UI updates results; a clear no-match message appears.

## 15. Opportunity filters
**Goal:** Implement Most Recent (60 days) and By Center filters.  
**Acceptance criteria:** API results follow documented date logic; center choice works; UI can reset filters.

## 16. Add/Edit Opportunities
**Goal:** Implement opportunity forms and POST/PUT routes.  
**Acceptance criteria:** Valid data saves; edit preloads values; invalid input is retained with messages; cancel discards changes.

## 17. Delete Opportunity
**Goal:** Safely delete an opportunity.  
**Acceptance criteria:** Administrator confirms deletion; cancel changes nothing; related links are removed by foreign-key behavior; list refreshes.

## 18. Volunteer -> Opportunity Matches
**Goal:** Show opportunities linked to a selected volunteer.  
**Acceptance criteria:** API uses the link table; UI identifies the volunteer; empty relationships have a useful message. No automatic matching is added.

## 19. Opportunity -> Volunteer Matches
**Goal:** Show volunteers linked to a selected opportunity.  
**Acceptance criteria:** API uses the link table; UI identifies the opportunity; empty relationships have a useful message.

## 20. Error handling
**Goal:** Standardize application error behavior.  
**Acceptance criteria:** API errors use consistent JSON/status codes; pages handle offline/session-expired states; server does not leak stack traces.

## 21. Integration testing
**Goal:** Cover critical API and browser workflows.  
**Acceptance criteria:** Automated tests cover health, login, authorization, search/filtering, and primary page navigation; CI-friendly command is documented.

## 22. Final README/demo documentation
**Goal:** Prepare the repository for instructor review.  
**Acceptance criteria:** Setup works from a clean clone; current features/assumptions are accurate; demo steps and team contributions are documented.

