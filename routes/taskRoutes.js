const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// POST - Create a task
router.post("/", async (req, res, next) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
});

// GET - Get all tasks
router.get("/", async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter);
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
});

// GET - Get one task
router.get("/:id", async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
});

// PUT - Update a task
router.put("/:id", async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
});

// DELETE - Delete a task
router.delete("/:id", async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;