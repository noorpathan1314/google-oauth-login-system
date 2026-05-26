// backend/app.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { PORT, FRONTEND_URL } from './config/index.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
// ... other imports (userRoutes later)

const app = express();
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Register auth routes
app.use('/', authRoutes);   // because routes start with /auth/google
app.use('/', userRoutes); // because route is /profile

// Test route
app.get('/api/health', (req, res) => res.json({ message: 'OK' }));

app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));