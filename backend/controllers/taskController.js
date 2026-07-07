const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

// @route  GET /api/tasks
// @access Private
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ deadline: 1 });
  res.json(tasks);
});

// @route  POST /api/tasks
// @access Private
const createTask = asyncHandler(async (req, res) => {
  const { taskName, deadline, completed } = req.body;

  if (!taskName || !deadline) {
    res.status(400);
    throw new Error("Task name and deadline are required");
  }

  const task = await Task.create({
    user: req.user._id,
    taskName,
    deadline,
    completed: completed || false,
  });

  res.status(201).json(task);
});

// @route  PUT /api/tasks/:id
// @access Private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to edit this task");
  }

  const { taskName, deadline, completed } = req.body;

  if (taskName !== undefined) task.taskName = taskName;
  if (deadline !== undefined) task.deadline = deadline;
  if (completed !== undefined) task.completed = completed;

  const updatedTask = await task.save();
  res.json(updatedTask);
});

// @route  DELETE /api/tasks/:id
// @access Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this task");
  }

  await task.deleteOne();
  res.json({ message: "Task deleted", _id: req.params.id });
});

module.exports = { getTasks, createTask, updateTask, deleteTask };
