import { readFileSync, writeFileSync, existsSync } from 'fs';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();
const USERS_FILE = './data/users.json';
const SECRET_KEY = 'secret123';

// Helper funksiyalar
const getUsers = () => existsSync(USERS_FILE) ? JSON.parse(readFileSync(USERS_FILE)) : [];
const saveUsers = (users) => writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

// REGISTER
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Bütün sahələri doldurun!' });

  const users = getUsers();
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Bu email artıq qeydiyyatdan keçib.' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now(), name, email, password: hashedPassword };
  users.push(newUser);
  saveUsers(users);

  res.status(201).json({ message: 'Qeydiyyat uğurla tamamlandı!' });
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const users = getUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: 'Email tapılmadı.' });

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) return res.status(400).json({ message: 'Şifrə yalnışdır.' });

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

export default router;
