import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import pool from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
const signupSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(190), password: z.string().min(8).max(100) });
const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1) });
function tokenFor(user) { return jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'local_only_change_me', { expiresIn: '12h' }); }
router.post('/register', async (req, res, next) => {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.issues[0].message });
    const { name, email, password } = parsed.data;
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email.toLowerCase()]);
    if (existing.length) return res.status(409).json({ message: 'An account with this email already exists.' });
    const hash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)', [name, email.toLowerCase(), hash]);
    const user = { id: result.insertId, name, email: email.toLowerCase(), role: 'customer' };
    res.status(201).json({ token: tokenFor(user), user });
  } catch (err) { next(err); }
});
router.post('/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: 'Enter a valid email and password.' });
    const [rows] = await pool.execute('SELECT id,name,email,password_hash,role FROM users WHERE email = ?', [parsed.data.email.toLowerCase()]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(parsed.data.password, user.password_hash))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    res.json({ token: tokenFor(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
router.get('/me', requireAuth, async (req, res, next) => {
  try { const [rows] = await pool.execute('SELECT id,name,email,role FROM users WHERE id = ?', [req.user.id]); if (!rows[0]) return res.status(404).json({message:'User not found.'}); res.json({user: rows[0]}); }
  catch (err) { next(err); }
});
export default router;
