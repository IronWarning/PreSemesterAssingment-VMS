import express from 'express';
import session from 'express-session';
import authRoutes from './routes/auth.js';
import volunteerRoutes from './routes/volunteers.js';
import opportunityRoutes from './routes/opportunities.js';

const app = express();
const port = process.env.PORT || 3001;
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'development-session-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' }
}));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', application: 'Volunteer Management System' }));
app.use('/api/auth', authRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/opportunities', opportunityRoutes);
app.use((error, _req, res, _next) => { console.error(error); res.status(500).json({ error: 'An unexpected server error occurred.' }); });
app.listen(port, () => console.log(`VMS API listening on http://localhost:${port}`));

