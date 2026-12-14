const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// CREATE: POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body || {};
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const task = await Task.create({ title, description, isCompleted, dueDate });
    return res.status(201).json({ success: true, data: task });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
});

// READ ALL: GET /api/tasks?completed=true
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          success: false,
          message: "completed must be true or false"
        });
      }
      filter.isCompleted = req.query.completed === "true";
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
});

// READ ONE: GET /api/tasks/:id
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// UPDATE: PATCH /api/tasks/:id
router.patch("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }

    const allowedFields = ["title", "description", "isCompleted", "dueDate"];
    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "Provide at least one valid field to update" });
    }
    if (updates.title !== undefined &&
        (typeof updates.title !== "string" || !updates.title.trim())) {
      return res.status(400).json({ success: false, message: "Title must be a non-empty string" });
    }
    if (updates.title !== undefined) updates.title = updates.title.trim();

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
});

// DELETE: DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
