const KEYS = {
  volunteers: 'vms.volunteers',
  opportunities: 'vms.opportunities',
  matches: 'vms.matches',
  session: 'vms.adminSession'
};

const approvalStatuses = ['Approved', 'Pending Approval', 'Disapproved', 'Inactive'];
const opportunityStatuses = ['Open', 'Planning', 'Closed'];

function daysFromToday(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function seedData() {
  const volunteers = [
    {
      id: 'vol-1', firstName: 'Avery', lastName: 'Johnson', username: 'ajohnson', password: 'demo123',
      preferredCenters: 'Downtown Center', skillsInterests: 'Tutoring, Event Support', availabilityTimes: 'Weekday evenings',
      address: '101 Main Street', homePhone: '555-0101', workPhone: '', cellPhone: '555-1101', email: 'avery@example.org',
      educationalBackground: 'B.A. English', currentLicenses: 'Driver license', emergencyContactName: 'Taylor Johnson',
      emergencyContactHomePhone: '555-2101', emergencyContactWorkPhone: '', emergencyContactEmail: 'taylor@example.org',
      emergencyContactAddress: '101 Main Street', driversLicenseCopyOnFile: true, socialSecurityCardCopyOnFile: true,
      approvalStatus: 'Approved'
    },
    {
      id: 'vol-2', firstName: 'Jordan', lastName: 'Lee', username: 'jlee', password: 'demo123',
      preferredCenters: 'North Center', skillsInterests: 'Food Service, Driving', availabilityTimes: 'Saturday mornings',
      address: '22 Oak Avenue', homePhone: '', workPhone: '', cellPhone: '555-1102', email: 'jordan@example.org',
      educationalBackground: 'Some college', currentLicenses: 'Commercial driver license', emergencyContactName: 'Sam Lee',
      emergencyContactHomePhone: '555-2102', emergencyContactWorkPhone: '', emergencyContactEmail: 'sam@example.org',
      emergencyContactAddress: '22 Oak Avenue', driversLicenseCopyOnFile: true, socialSecurityCardCopyOnFile: false,
      approvalStatus: 'Pending Approval'
    },
    {
      id: 'vol-3', firstName: 'Morgan', lastName: 'Patel', username: 'mpatel', password: 'demo123',
      preferredCenters: 'Downtown Center', skillsInterests: 'Fundraising, Social Media', availabilityTimes: 'Weekends',
      address: '8 Pine Road', homePhone: '555-0103', workPhone: '', cellPhone: '555-1103', email: 'morgan@example.org',
      educationalBackground: 'B.B.A.', currentLicenses: '', emergencyContactName: 'Alex Patel',
      emergencyContactHomePhone: '555-2103', emergencyContactWorkPhone: '', emergencyContactEmail: 'alex@example.org',
      emergencyContactAddress: '8 Pine Road', driversLicenseCopyOnFile: false, socialSecurityCardCopyOnFile: false,
      approvalStatus: 'Approved'
    },
    {
      id: 'vol-4', firstName: 'Riley', lastName: 'Garcia', username: 'rgarcia', password: 'demo123',
      preferredCenters: 'East Center', skillsInterests: 'Translation, Reception', availabilityTimes: 'Tuesday and Thursday',
      address: '44 Lake Drive', homePhone: '', workPhone: '', cellPhone: '555-1104', email: 'riley@example.org',
      educationalBackground: 'A.A. Communications', currentLicenses: '', emergencyContactName: 'Jamie Garcia',
      emergencyContactHomePhone: '555-2104', emergencyContactWorkPhone: '', emergencyContactEmail: 'jamie@example.org',
      emergencyContactAddress: '44 Lake Drive', driversLicenseCopyOnFile: false, socialSecurityCardCopyOnFile: false,
      approvalStatus: 'Inactive'
    },
    {
      id: 'vol-5', firstName: 'Casey', lastName: 'Brown', username: 'cbrown', password: 'demo123',
      preferredCenters: 'North Center', skillsInterests: 'Construction, Landscaping', availabilityTimes: 'Flexible',
      address: '72 Hill Street', homePhone: '555-0105', workPhone: '', cellPhone: '555-1105', email: 'casey@example.org',
      educationalBackground: 'Trade school', currentLicenses: 'Contractor license', emergencyContactName: 'Drew Brown',
      emergencyContactHomePhone: '555-2105', emergencyContactWorkPhone: '', emergencyContactEmail: 'drew@example.org',
      emergencyContactAddress: '72 Hill Street', driversLicenseCopyOnFile: true, socialSecurityCardCopyOnFile: false,
      approvalStatus: 'Disapproved'
    }
  ];

  const opportunities = [
    { id: 'opp-1', name: 'After-School Tutor', description: 'Help students with homework.', center: 'Downtown Center', location: 'Room 204', startDate: daysFromToday(8), endDate: daysFromToday(115), skillsNeeded: 'Tutoring', volunteersNeeded: 4, status: 'Open', createdAt: daysFromToday(-4) },
    { id: 'opp-2', name: 'Community Food Drive', description: 'Sort and distribute donations.', center: 'North Center', location: 'Main Hall', startDate: daysFromToday(19), endDate: daysFromToday(19), skillsNeeded: 'Food Service', volunteersNeeded: 12, status: 'Open', createdAt: daysFromToday(-12) },
    { id: 'opp-3', name: 'Neighborhood Cleanup', description: 'Clean public green spaces.', center: 'East Center', location: 'Riverside Park', startDate: daysFromToday(26), endDate: daysFromToday(26), skillsNeeded: 'Landscaping', volunteersNeeded: 20, status: 'Open', createdAt: daysFromToday(-70) },
    { id: 'opp-4', name: 'Annual Fundraiser', description: 'Support the annual donor event.', center: 'Downtown Center', location: 'Civic Center', startDate: daysFromToday(47), endDate: daysFromToday(47), skillsNeeded: 'Fundraising, Event Support', volunteersNeeded: 10, status: 'Planning', createdAt: daysFromToday(-1) }
  ];

  const matches = [
    { volunteerId: 'vol-1', opportunityId: 'opp-1' },
    { volunteerId: 'vol-1', opportunityId: 'opp-4' },
    { volunteerId: 'vol-2', opportunityId: 'opp-2' },
    { volunteerId: 'vol-3', opportunityId: 'opp-4' },
    { volunteerId: 'vol-5', opportunityId: 'opp-3' }
  ];

  write(KEYS.volunteers, volunteers);
  write(KEYS.opportunities, opportunities);
  write(KEYS.matches, matches);
}

export function initializeDemoData() {
  if (!Array.isArray(read(KEYS.volunteers)) || !Array.isArray(read(KEYS.opportunities)) || !Array.isArray(read(KEYS.matches))) {
    seedData();
  }
}

export function resetDemoData() {
  seedData();
}

export function login(username, password) {
  if (username.trim() !== 'admin' || password !== 'admin123') return false;
  sessionStorage.setItem(KEYS.session, JSON.stringify({ username: 'admin' }));
  return true;
}

export function logout() {
  sessionStorage.removeItem(KEYS.session);
}

export function isAdminAuthenticated() {
  return Boolean(sessionStorage.getItem(KEYS.session));
}

export function getVolunteers() {
  initializeDemoData();
  return read(KEYS.volunteers);
}

export function getOpportunities() {
  initializeDemoData();
  return read(KEYS.opportunities);
}

export function validateVolunteer(input, editingId = null) {
  const errors = {};
  if (!input.firstName?.trim()) errors.firstName = 'First name is required.';
  if (!input.lastName?.trim()) errors.lastName = 'Last name is required.';
  if (!input.username?.trim()) errors.username = 'Username is required.';
  if (!editingId && !input.password) errors.password = 'Password is required.';
  if (!input.email?.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.email = 'Enter a valid email address.';
  if (!approvalStatuses.includes(input.approvalStatus)) errors.approvalStatus = 'Choose a valid approval status.';
  const duplicate = getVolunteers().find((volunteer) => volunteer.id !== editingId && volunteer.username.toLowerCase() === input.username?.trim().toLowerCase());
  if (duplicate) errors.username = 'That username is already in use.';
  return errors;
}

export function saveVolunteer(input, editingId = null) {
  const errors = validateVolunteer(input, editingId);
  if (Object.keys(errors).length) return { errors };
  const volunteers = getVolunteers();
  const cleaned = {
    ...input,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    username: input.username.trim(),
    email: input.email.trim(),
    driversLicenseCopyOnFile: Boolean(input.driversLicenseCopyOnFile),
    socialSecurityCardCopyOnFile: Boolean(input.socialSecurityCardCopyOnFile)
  };
  if (editingId) {
    const index = volunteers.findIndex((volunteer) => volunteer.id === editingId);
    if (index < 0) return { errors: { form: 'Volunteer not found.' } };
    if (!cleaned.password) cleaned.password = volunteers[index].password;
    volunteers[index] = { ...volunteers[index], ...cleaned, id: editingId };
  } else {
    volunteers.push({ ...cleaned, id: makeId('vol') });
  }
  write(KEYS.volunteers, volunteers);
  return { volunteer: editingId ? volunteers.find((item) => item.id === editingId) : volunteers.at(-1) };
}

export function validateOpportunity(input) {
  const errors = {};
  if (!input.name?.trim()) errors.name = 'Opportunity name is required.';
  if (!input.center?.trim()) errors.center = 'Center is required.';
  if (!input.startDate) errors.startDate = 'Start date is required.';
  if (!input.endDate) errors.endDate = 'End date is required.';
  if (input.startDate && input.endDate && input.endDate < input.startDate) errors.endDate = 'End date cannot be before the start date.';
  if (!Number.isInteger(Number(input.volunteersNeeded)) || Number(input.volunteersNeeded) < 1) errors.volunteersNeeded = 'Enter at least one volunteer.';
  if (!opportunityStatuses.includes(input.status)) errors.status = 'Choose a valid status.';
  return errors;
}

export function saveOpportunity(input, editingId = null) {
  const errors = validateOpportunity(input);
  if (Object.keys(errors).length) return { errors };
  const opportunities = getOpportunities();
  const cleaned = {
    ...input,
    name: input.name.trim(),
    center: input.center.trim(),
    volunteersNeeded: Number(input.volunteersNeeded)
  };
  if (editingId) {
    const index = opportunities.findIndex((opportunity) => opportunity.id === editingId);
    if (index < 0) return { errors: { form: 'Opportunity not found.' } };
    opportunities[index] = { ...opportunities[index], ...cleaned, id: editingId };
  } else {
    opportunities.push({ ...cleaned, id: makeId('opp'), createdAt: new Date().toISOString().slice(0, 10) });
  }
  write(KEYS.opportunities, opportunities);
  return { opportunity: editingId ? opportunities.find((item) => item.id === editingId) : opportunities.at(-1) };
}

export function deleteOpportunity(id) {
  write(KEYS.opportunities, getOpportunities().filter((opportunity) => opportunity.id !== id));
  write(KEYS.matches, read(KEYS.matches).filter((match) => match.opportunityId !== id));
}

export function getOpportunitiesForVolunteer(volunteerId) {
  initializeDemoData();
  const opportunityIds = read(KEYS.matches).filter((match) => match.volunteerId === volunteerId).map((match) => match.opportunityId);
  return getOpportunities().filter((opportunity) => opportunityIds.includes(opportunity.id));
}

export function getVolunteersForOpportunity(opportunityId) {
  initializeDemoData();
  const volunteerIds = read(KEYS.matches).filter((match) => match.opportunityId === opportunityId).map((match) => match.volunteerId);
  return getVolunteers().filter((volunteer) => volunteerIds.includes(volunteer.id));
}

export { approvalStatuses, opportunityStatuses };
