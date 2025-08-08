require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { sequelize } = require('./src/models');
const authRoutes = require('./src/routes/auth');
const projectRoutes = require('./src/routes/projects');
const adminRoutes = require('./src/routes/admin');
const path = require('path');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req,res)=> res.json({ok:true, message:'API running'}));

const PORT = process.env.PORT || 3000;
async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
  } catch(e) {
    console.error('DB connection failed:', e.message);
  }
  app.listen(PORT, ()=> console.log('Listening on', PORT));
}
start();
