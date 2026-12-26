const express = require('express');
const { getProjectModel } = require('../models/getModels');
const requirePermission = require('../middleware/requirePermission');

const router = express.Router();

// GET /api/projects -> sirf is tenant ke projects (project:read chahiye)
router.get('/', requirePermission('project:read'), async (req, res, next) => {
  try {
    const Project = getProjectModel(req.db);
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

// POST /api/projects -> naya project (project:create chahiye)
router.post('/', requirePermission('project:create'), async (req, res, next) => {
  try {
    const { name, description, status } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'name zaroori hai' });
    }

    const Project = getProjectModel(req.db);
    const project = await Project.create({ name, description, status });
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id -> project hatao (project:delete chahiye)
router.delete('/:id', requirePermission('project:delete'), async (req, res, next) => {
  try {
    const Project = getProjectModel(req.db);
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json({ message: 'Project deleted' });
  } catch (err) {
    // galat id format par bhi 400 do, 500 nahi
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid project id' });
    }
    next(err);
  }
});

module.exports = router;