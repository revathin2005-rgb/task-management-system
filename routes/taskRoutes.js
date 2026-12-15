
const express = require('express');
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');

// POST - Create Task
router.post('/', createTask);

// GET - Get All Tasks
router.get('/', getAllTasks);
// GET - Task Statistics
router.get('/stats', getTaskStats);

// GET - Get Single Task
router.get('/:id', getTaskById);
// PATCH - Update Task
router.patch('/:id', updateTask);

// DELETE - Delete Task
router.delete('/:id', deleteTask);


module.exports = router;
