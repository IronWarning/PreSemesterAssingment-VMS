import bcrypt from 'bcrypt';
import db from './database.js';

const volunteerRows = [
  ['Avery', 'Johnson', 'ajohnson', 'avery@example.org', 'Downtown Center', 'Tutoring, Event Support', 'Weekday evenings', 'Approved'],
  ['Jordan', 'Lee', 'jlee', 'jordan@example.org', 'North Center', 'Food Service, Driving', 'Saturday mornings', 'Pending Approval'],
  ['Morgan', 'Patel', 'mpatel', 'morgan@example.org', 'Downtown Center', 'Fundraising, Social Media', 'Weekends', 'Approved'],
  ['Riley', 'Garcia', 'rgarcia', 'riley@example.org', 'East Center', 'Translation, Reception', 'Tuesday and Thursday', 'Inactive'],
  ['Casey', 'Brown', 'cbrown', 'casey@example.org', 'North Center', 'Construction, Landscaping', 'Flexible', 'Disapproved']
];

const opportunityRows = [
  ['After-School Tutor', 'Help students with homework.', 'Downtown Center', 'Room 204', '2026-08-25', '2026-12-10', 'Tutoring', 4, 'Open'],
  ['Community Food Drive', 'Sort and distribute donations.', 'North Center', 'Main Hall', '2026-09-05', '2026-09-05', 'Food Service', 12, 'Open'],
  ['Neighborhood Cleanup', 'Clean public green spaces.', 'East Center', 'Riverside Park', '2026-09-12', '2026-09-12', 'Landscaping', 20, 'Open'],
  ['Annual Fundraiser', 'Support the annual donor event.', 'Downtown Center', 'Civic Center', '2026-10-03', '2026-10-03', 'Fundraising, Event Support', 10, 'Planning']
];

function seed() {
  db.exec('BEGIN');
  try {
    db.exec('DELETE FROM volunteer_opportunities; DELETE FROM opportunities; DELETE FROM volunteers; DELETE FROM administrators;');
    const passwordHash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO administrators (username, password_hash) VALUES (?, ?)').run('admin', passwordHash);

    const volunteerPassword = bcrypt.hashSync('development-only', 10);
    const addVolunteer = db.prepare(`INSERT INTO volunteers
      (first_name, last_name, username, password_hash, email, preferred_centers, skills_interests, availability_times, approval_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    const volunteerIds = volunteerRows.map(([first, last, username, email, centers, skills, availability, status]) => {
      const result = addVolunteer.run(first, last, username, volunteerPassword, email, centers, skills, availability, status);
      return Number(result.lastInsertRowid);
    });

    const addOpportunity = db.prepare(`INSERT INTO opportunities
      (name, description, center, location, start_date, end_date, skills_needed, volunteers_needed, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    const opportunityIds = opportunityRows.map((row) => Number(addOpportunity.run(...row).lastInsertRowid));

    const addMatch = db.prepare('INSERT INTO volunteer_opportunities (volunteer_id, opportunity_id) VALUES (?, ?)');
    [[0, 0], [0, 3], [1, 1], [2, 3], [4, 2]].forEach(([volunteerIndex, opportunityIndex]) => {
      addMatch.run(volunteerIds[volunteerIndex], opportunityIds[opportunityIndex]);
    });
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

seed();
console.log('Seed complete. Development login: admin / admin123');
