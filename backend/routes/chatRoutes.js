import express from 'express';
import fs from 'fs-extra';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import ChatProject from '../models/ChatProject.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const DATA_FILE = join(__dirname, '..', 'data', 'projects.json');

// Helper functions
async function readProjects() {
  try {
    const data = await fs.readJson(DATA_FILE);
    return data.map(project => ChatProject.fromJSON(project));
  } catch (error) {
    return [];
  }
}

async function writeProjects(projects) {
  await fs.writeJson(DATA_FILE, projects.map(p => p.toJSON()), { spaces: 2 });
}

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await readProjects();
    res.json(projects.map(p => ({
      id: p.id,
      name: p.name,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      metadata: p.metadata,
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get single project with full details
router.get('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project.toJSON());
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create new project
router.post('/', async (req, res) => {
  try {
    const projects = await readProjects();
    const newProject = new ChatProject(req.body);
    projects.push(newProject);
    await writeProjects(projects);
    res.status(201).json(newProject.toJSON());
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update project
router.put('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const index = projects.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const updatedProject = new ChatProject({
      ...projects[index].toJSON(),
      ...req.body,
      id: req.params.id,
      updatedAt: new Date().toISOString(),
    });
    
    projects[index] = updatedProject;
    await writeProjects(projects);
    res.json(updatedProject.toJSON());
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const filtered = projects.filter(p => p.id !== req.params.id);
    await writeProjects(filtered);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// Add message to project
router.post('/:id/messages', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const newMessage = project.addMessage(req.body);
    await writeProjects(projects);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add message' });
  }
});

// Update message
router.put('/:id/messages/:messageId', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const updatedMessage = project.updateMessage(req.params.messageId, req.body);
    if (!updatedMessage) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    await writeProjects(projects);
    res.json(updatedMessage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update message' });
  }
});

// Delete message
router.delete('/:id/messages/:messageId', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const deleted = project.deleteMessage(req.params.messageId);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    await writeProjects(projects);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// Get project statistics
router.get('/:id/stats', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json(project.getStats());
  } catch (error) {
    res.status(500).json({ error: 'Failed to get statistics' });
  }
});

// Clone project
router.post('/:id/clone', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const clonedProject = project.clone(req.body.newName);
    projects.push(clonedProject);
    await writeProjects(projects);
    res.status(201).json(clonedProject.toJSON());
  } catch (error) {
    res.status(500).json({ error: 'Failed to clone project' });
  }
});

// Export project as text
router.get('/:id/export/text', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const textExport = project.exportForText();
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename=${project.name}.txt`);
    res.send(textExport);
  } catch (error) {
    res.status(500).json({ error: 'Failed to export project' });
  }
});

export default router;