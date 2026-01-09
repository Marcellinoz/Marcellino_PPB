const express = require('express');
const jwt = require('jsonwebtoken');
const fs = require('fs').promises;
const path = require('path');
const { hashPassword, verifyPassword } = require('../utils/bcrypt');

const router = express.Router();

// Path ke file users.json
const USERS_FILE = path.join(__dirname, '../data/users.json');

/**
 * Baca data users dari file JSON
 */
const readUsers = async () => {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
};

/**
 * Tulis data users ke file JSON
 */
const writeUsers = async (users) => {
  try {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error writing users file:', error);
    throw error;
  }
};

/**
 * Generate JWT token
 */
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

/**
 * Middleware untuk verifikasi JWT token
 */
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const users = await readUsers();
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

/**
 * POST /api/auth/login
 * Login user
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi input
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email dan password wajib diisi'
      });
    }

    // Baca data users
    const users = await readUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({
        error: 'Email atau password salah'
      });
    }

    // Verifikasi password (simple comparison untuk development)
    const isPasswordValid = password === user.password;
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Email atau password salah'
      });
    }

    // Generate token
    const token = generateToken(user.id);

    // Response sukses (tanpa password)
    const { password: _, ...userWithoutPassword } = user;
    res.json({
      message: 'Login berhasil',
      user: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan server'
    });
  }
});

/**
 * POST /api/auth/register
 * Register user baru
 */
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role = 'user' } = req.body;

    // Validasi input
    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'Nama, email, dan password wajib diisi'
      });
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Format email tidak valid'
      });
    }

    // Validasi password minimal 3 karakter (simple untuk development)
    if (password.length < 3) {
      return res.status(400).json({
        error: 'Password minimal 3 karakter'
      });
    }

    // Baca data users
    const users = await readUsers();

    // Cek apakah email sudah terdaftar
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        error: 'Email sudah terdaftar'
      });
    }

    // Simpan password plain text (untuk development)
    const userPassword = password;

    // Buat user baru
    const newUser = {
      id: (users.length + 1).toString(),
      name,
      email,
      password: userPassword,
      role,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Tambah ke array users
    users.push(newUser);

    // Simpan ke file
    await writeUsers(users);

    // Generate token
    const token = generateToken(newUser.id);

    // Response sukses (tanpa password)
    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({
      message: 'Registrasi berhasil',
      user: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan server'
    });
  }
});

/**
 * GET /api/auth/profile
 * Get user profile (protected route)
 */
router.get('/profile', authenticateToken, (req, res) => {
  try {
    const { password: _, ...userWithoutPassword } = req.user;
    res.json({
      message: 'Profile berhasil diambil',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan server'
    });
  }
});

/**
 * PUT /api/auth/profile
 * Update user profile (protected route)
 */
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    // Validasi input
    if (!name || !email) {
      return res.status(400).json({
        error: 'Nama dan email wajib diisi'
      });
    }

    // Baca data users
    const users = await readUsers();
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({
        error: 'User tidak ditemukan'
      });
    }

    // Cek apakah email sudah digunakan user lain
    const existingUser = users.find(u => u.email === email && u.id !== userId);
    if (existingUser) {
      return res.status(409).json({
        error: 'Email sudah digunakan'
      });
    }

    // Update user
    users[userIndex] = {
      ...users[userIndex],
      name,
      email,
      updatedAt: new Date().toISOString()
    };

    // Simpan ke file
    await writeUsers(users);

    // Response sukses (tanpa password)
    const { password: _, ...userWithoutPassword } = users[userIndex];
    res.json({
      message: 'Profile berhasil diupdate',
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan server'
    });
  }
});

module.exports = router;