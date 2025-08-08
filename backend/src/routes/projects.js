const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { Project, ProjectMedia, User, Comment, Reaction } = require('../models');
const { authenticate } = require('../middleware/auth');

// Create project
router.post('/', authenticate, upload.array('files', 5), async (req,res)=>{
  const { title, description, category } = req.body;
  const ownerId = req.user.id;
  if(!title) return res.status(400).json({error:'title requerido'});
  try{
    const project = await Project.create({ title, description, category, owner_id: ownerId });
    const files = req.files || [];
    const medias = [];
    for(const f of files){
      const m = await ProjectMedia.create({
        project_id: project.id,
        filename: f.originalname || f.filename,
        url: `/uploads/${f.filename}`,
        mime_type: f.mimetype,
        size_bytes: f.size
      });
      medias.push(m);
    }
    const resObj = project.toJSON();
    resObj.media = medias;
    return res.status(201).json(resObj);
  }catch(e){
    console.error(e);
    return res.status(500).json({error:'error interno'});
  }
});

// List projects
router.get('/', async (req,res)=>{
  const q = req.query.q || '';
  const where = q ? { title: q } : {};
  const projects = await Project.findAll({ where, include: [{ model: ProjectMedia, as: 'ProjectMedia' }] });
  return res.json({ total: projects.length, results: projects });
});

// Get project detail
router.get('/:id', async (req,res)=>{
  const id = req.params.id;
  const project = await Project.findByPk(id, { include: [ { model: ProjectMedia }, { model: Comment }, { model: Reaction } ] });
  if(!project) return res.status(404).json({error:'no encontrado'});
  return res.json(project);
});

module.exports = router;
