import { Router } from 'express';
import db from '../database/database.js';
import requireAuth from '../middleware/requireAuth.js';

const router = Router();
router.use(requireAuth);
router.get('/', (req, res) => {
  const search = String(req.query.search || '').trim();
  const status = String(req.query.status || 'Approved/Pending Approval');
  const conditions = [];
  const values = [];
  if (search) {
    conditions.push("(first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR username LIKE ?)");
    values.push(...Array(4).fill(`%${search}%`));
  }
  if (status === 'Approved/Pending Approval') conditions.push("approval_status IN ('Approved', 'Pending Approval')");
  else if (['Approved', 'Pending Approval', 'Disapproved', 'Inactive'].includes(status)) {
    conditions.push('approval_status = ?'); values.push(status);
  } else if (status !== 'All') return res.status(400).json({ error: 'Invalid status filter.' });
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  res.json(db.prepare(`SELECT id, first_name, last_name, username, email, preferred_centers, skills_interests, availability_times, approval_status FROM volunteers ${where} ORDER BY last_name, first_name`).all(...values));
});
router.get('/:id', (req, res) => {
  const volunteer = db.prepare('SELECT * FROM volunteers WHERE id = ?').get(req.params.id);
  if (!volunteer) return res.status(404).json({ error: 'Volunteer not found.' });
  delete volunteer.password_hash;
  res.json(volunteer);
});
router.post('/', (_req, res) => res.status(501).json({ error: 'Adding volunteers is not implemented yet.' }));
router.put('/:id', (_req, res) => res.status(501).json({ error: 'Editing volunteers is not implemented yet.' }));
export default router;

