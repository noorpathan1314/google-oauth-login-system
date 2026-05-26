import { Router } from 'express';
import { readJSON } from '../utils/fileUtils.js';

const router = Router();

// GET /profile - Get current logged-in user info
router.get('/profile', async (req, res) => {
  const { sid } = req.cookies;
  if (!sid) {
    return res.status(401).json({ error: 'Not logged in' });
  }

  const sessions = await readJSON('sessions.json');
  const session = sessions.find(s => s.sessionId === sid);
  if (!session) {
    return res.status(401).json({ error: 'Invalid session' });
  }

  const users = await readJSON('users.json');
  const user = users.find(u => u.id === session.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Return user info (without any sensitive data)
  res.json({ name: user.name, email: user.email, picture: user.picture });
});

export default router;