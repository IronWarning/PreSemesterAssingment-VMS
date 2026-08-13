import { Router } from 'express';
import db from '../database/database.js';
import requireAuth from '../middleware/requireAuth.js';
const router = Router();
router.use(requireAuth);
router.get('/', (_req, res) => res.json(db.prepare('SELECT * FROM opportunities ORDER BY start_date, name').all()));
router.get('/:id', (req, res) => {
  const item = db.prepare('SELECT * FROM opportunities WHERE id = ?').get(req.params.id);
  if (!item) return res.status(404).json({ error: 'Opportunity not found.' });
  res.json(item);
});
router.post('/', (_req, res) => res.status(501).json({ error: 'Adding opportunities is not implemented yet.' }));
router.put('/:id', (_req, res) => res.status(501).json({ error: 'Editing opportunities is not implemented yet.' }));
router.delete('/:id', (_req, res) => res.status(501).json({ error: 'Deleting opportunities is not implemented yet.' }));
export default router;

