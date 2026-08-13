PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS administrators (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS volunteers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  preferred_centers TEXT,
  skills_interests TEXT,
  availability_times TEXT,
  address TEXT,
  home_phone TEXT,
  work_phone TEXT,
  cell_phone TEXT,
  email TEXT NOT NULL,
  educational_background TEXT,
  current_licenses TEXT,
  emergency_contact_name TEXT,
  emergency_contact_home_phone TEXT,
  emergency_contact_work_phone TEXT,
  emergency_contact_email TEXT,
  emergency_contact_address TEXT,
  drivers_license_copy_on_file INTEGER NOT NULL DEFAULT 0 CHECK (drivers_license_copy_on_file IN (0, 1)),
  social_security_card_copy_on_file INTEGER NOT NULL DEFAULT 0 CHECK (social_security_card_copy_on_file IN (0, 1)),
  approval_status TEXT NOT NULL DEFAULT 'Pending Approval' CHECK (approval_status IN ('Approved', 'Pending Approval', 'Disapproved', 'Inactive'))
);

CREATE TABLE IF NOT EXISTS opportunities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  center TEXT,
  location TEXT,
  start_date TEXT,
  end_date TEXT,
  skills_needed TEXT,
  volunteers_needed INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'Open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS volunteer_opportunities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  volunteer_id INTEGER NOT NULL,
  opportunity_id INTEGER NOT NULL,
  UNIQUE (volunteer_id, opportunity_id),
  FOREIGN KEY (volunteer_id) REFERENCES volunteers(id) ON DELETE CASCADE,
  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE
);

