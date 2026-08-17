import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deleteOpportunity,
  getOpportunities,
  getOpportunitiesForVolunteer,
  getVolunteers,
  getVolunteersForOpportunity,
  initializeDemoData,
  isAdminAuthenticated,
  login,
  logout,
  resetDemoData,
  saveOpportunity,
  saveVolunteer
} from './store.js';

class MemoryStorage {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
  clear() { this.values.clear(); }
}

globalThis.localStorage = new MemoryStorage();
globalThis.sessionStorage = new MemoryStorage();

test.beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  initializeDemoData();
});

test('initializes repeatable demo records and matches', () => {
  assert.equal(getVolunteers().length, 5);
  assert.equal(getOpportunities().length, 4);
  assert.equal(getOpportunitiesForVolunteer('vol-1').length, 2);
  assert.equal(getVolunteersForOpportunity('opp-4').length, 2);
});

test('simulates administrator login and logout', () => {
  assert.equal(login('admin', 'wrong'), false);
  assert.equal(isAdminAuthenticated(), false);
  assert.equal(login('admin', 'admin123'), true);
  assert.equal(isAdminAuthenticated(), true);
  logout();
  assert.equal(isAdminAuthenticated(), false);
});

test('validates, adds, and edits volunteers', () => {
  const invalid = saveVolunteer({ firstName: '', lastName: '', username: 'ajohnson', password: '', email: 'bad', approvalStatus: 'Unknown' });
  assert.equal(invalid.errors.firstName, 'First name is required.');
  assert.equal(invalid.errors.username, 'That username is already in use.');
  assert.equal(invalid.errors.email, 'Enter a valid email address.');

  const added = saveVolunteer({
    firstName: 'Robin', lastName: 'Smith', username: 'rsmith', password: 'demo', email: 'robin@example.org',
    approvalStatus: 'Pending Approval', driversLicenseCopyOnFile: false, socialSecurityCardCopyOnFile: false
  });
  assert.ok(added.volunteer.id);
  assert.equal(getVolunteers().length, 6);

  const edited = saveVolunteer({ ...added.volunteer, password: '', approvalStatus: 'Approved' }, added.volunteer.id);
  assert.equal(edited.volunteer.approvalStatus, 'Approved');
  assert.equal(edited.volunteer.password, 'demo');
});

test('validates, adds, edits, and deletes opportunities', () => {
  const invalid = saveOpportunity({ name: '', center: '', startDate: '2026-09-10', endDate: '2026-09-01', volunteersNeeded: 0, status: 'Unknown' });
  assert.equal(invalid.errors.name, 'Opportunity name is required.');
  assert.equal(invalid.errors.endDate, 'End date cannot be before the start date.');

  const added = saveOpportunity({
    name: 'Book Drive', description: 'Sort donated books.', center: 'East Center', location: 'Library',
    startDate: '2026-09-20', endDate: '2026-09-20', skillsNeeded: 'Organization', volunteersNeeded: 3, status: 'Open'
  });
  assert.equal(getOpportunities().length, 5);

  const edited = saveOpportunity({ ...added.opportunity, status: 'Planning' }, added.opportunity.id);
  assert.equal(edited.opportunity.status, 'Planning');

  assert.equal(getOpportunitiesForVolunteer('vol-1').length, 2);
  deleteOpportunity('opp-1');
  assert.equal(getOpportunities().length, 4);
  assert.equal(getOpportunitiesForVolunteer('vol-1').length, 1);
});

test('reset restores all original demo data', () => {
  deleteOpportunity('opp-1');
  resetDemoData();
  assert.equal(getVolunteers().length, 5);
  assert.equal(getOpportunities().length, 4);
  assert.equal(getOpportunitiesForVolunteer('vol-1').length, 2);
});
