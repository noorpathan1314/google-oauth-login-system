// backend/routes/authRoutes.js
import { Router } from 'express';
import crypto from 'crypto';
import { CLIENT_ID, REDIRECT_URI, FRONTEND_URL } from '../config/index.js';
import { fetchUserFromGoogle } from '../services/googleAuthService.js';
import { readJSON, writeJSON } from '../utils/fileUtils.js';

const router = Router();

// 1. Redirect to Google
router.get('/auth/google', (req, res) => {
  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${CLIENT_ID}&scope=openid email profile&redirect_uri=${REDIRECT_URI}`;
  res.redirect(authUrl);
});

// 2. Google callback
router.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) {
    return res.status(400).send('No code provided');
  }

  // Fetch user info from Google using the code
  const userInfo = await fetchUserFromGoogle(code);
  if (!userInfo) {
    return res.status(500).send('Failed to fetch user info');
  }

  // userInfo contains: { sub, email, name, picture, ... }
  const { sub: googleId, email, name, picture } = userInfo;

  // Read existing users and sessions
  let users = await readJSON('users.json');
  let sessions = await readJSON('sessions.json');

  // Check if user already exists
  let existingUser = users.find(u => u.id === googleId);
  if (!existingUser) {
    // New user: save to users.json
    existingUser = { id: googleId, email, name, picture };
    users.push(existingUser);
    await writeJSON('users.json', users);
  }

  // Create a new session ID
  const sessionId = crypto.randomUUID();

  // Check if user already has a session (optional: update existing)
  const existingSessionIndex = sessions.findIndex(s => s.userId === googleId);
  if (existingSessionIndex !== -1) {
    // Update existing session with new sessionId
    sessions[existingSessionIndex].sessionId = sessionId;
  } else {
    sessions.push({ sessionId, userId: googleId });
  }
  await writeJSON('sessions.json', sessions);

  // Redirect to frontend callback.html with sessionId
  res.redirect(`${FRONTEND_URL}/callback.html?sid=${sessionId}`);
});


router.get('/session-cookie', (req, res) => {
  const { sid } = req.query;
  if (!sid) {
    return res.status(400).send('Missing sid');
  }
  res.cookie('sid', sid, {
    maxAge: 1000 * 60 * 60 * 24 * 7,  // 7 days
    httpOnly: true,
    sameSite: 'lax',
  });
  res.status(200).end();
});

router.post('/logout', async (req, res) => {
  const { sid } = req.cookies;
  if (sid) {
    let sessions = await readJSON('sessions.json');
    sessions = sessions.filter(s => s.sessionId !== sid);
    await writeJSON('sessions.json', sessions);
  }
  res.clearCookie('sid');
  res.status(204).end();
});

export default router;