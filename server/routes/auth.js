import { Router } from 'express';
import bcrypt from 'bcrypt';
import db from '../database/database.js';

const router = Router();
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password are required.' });
  const administrator = db.prepare('SELECT * FROM administrators WHERE username = ?').get(username);
  if (!administrator || !bcrypt.compareSync(password, administrator.password_hash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }
  req.session.administrator = { id: administrator.id, username: administrator.username };
  res.json({ administrator: req.session.administrator });
});
router.post('/logout', (req, res, next) => req.session.destroy((error) => error ? next(error) : res.json({ message: 'Logged out.' })));
router.get('/session', (req, res) => res.json({ administrator: req.session.administrator || null }));
export default router;

