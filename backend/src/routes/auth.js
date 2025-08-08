const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

router.post('/register', async (req,res)=>{
  const { name, email, password } = req.body;
  if(!name || !email || !password) return res.status(400).json({error:'Campos obligatorios'});
  try{
    const exists = await User.findOne({ where: { email }});
    if(exists) return res.status(409).json({error:'Email ya registrado'});
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password_hash: hash });
    const token = jwt.sign({ uid: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    return res.status(201).json({ id:user.id, name:user.name, email:user.email, token });
  }catch(e){
    console.error(e);
    return res.status(500).json({error:'error interno'});
  }
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({error:'Campos obligatorios'});
  try{
    const user = await User.findOne({ where: { email }});
    if(!user) return res.status(401).json({error:'Credenciales invalidas'});
    const ok = await bcrypt.compare(password, user.password_hash);
    if(!ok) return res.status(401).json({error:'Credenciales invalidas'});
    if(user.is_blocked) return res.status(423).json({error:'Usuario bloqueado'});
    const token = jwt.sign({ uid: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    return res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  }catch(e){
    console.error(e);
    return res.status(500).json({error:'error interno'});
  }
});

module.exports = router;
