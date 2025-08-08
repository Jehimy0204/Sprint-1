const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { User } = require('../models');
const { authenticate, requireRole } = require('../middleware/auth');

// List users (admin only)
router.get('/users', authenticate, requireRole('admin'), async (req,res)=>{
  const users = await User.findAll({ attributes: ['id','name','email','role','is_blocked','created_at'] });
  return res.json({ total: users.length, results: users });
});

// Create user (admin)
router.post('/users', authenticate, requireRole('admin'), async (req,res)=>{
  const { name, email, password, role='user' } = req.body;
  if(!name || !email || !password) return res.status(400).json({ error: 'Campos obligatorios' });
  const exists = await User.findOne({ where: { email }});
  if(exists) return res.status(409).json({ error: 'Email ya registrado' });
  const hash = await bcrypt.hash(password, 12);
  const u = await User.create({ name, email, password_hash: hash, role });
  return res.status(201).json({ id: u.id, email: u.email, name: u.name, role: u.role });
});

// Block / unblock user
router.patch('/users/:id/block', authenticate, requireRole('admin'), async (req,res)=>{
  const id = req.params.id;
  const user = await User.findByPk(id);
  if(!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  user.is_blocked = !user.is_blocked;
  await user.save();
  return res.json({ id: user.id, is_blocked: user.is_blocked });
});

module.exports = router;
