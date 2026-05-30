const Task = require("../models/Task");

// GET TASKS
exports.getTasks = async (req, res) => {
  try {
    const userId = req.user?.user?.id || req.user?.id;

    const tasks = await Task.find({ user: userId });

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const userId = req.user?.user?.id || req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      dueDate: req.body.dueDate,
      reminder: req.body.reminder,
      priority: req.body.priority,
      status: req.body.status,

      user: userId,
      taskId: `TASK-${Date.now()}`
    });

    res.status(201).json(task);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};