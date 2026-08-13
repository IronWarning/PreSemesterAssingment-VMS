export default function requireAuth(req, res, next) {
  if (!req.session.administrator) return res.status(401).json({ error: 'Authentication required.' });
  next();
}

