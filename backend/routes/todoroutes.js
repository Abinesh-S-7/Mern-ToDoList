const express = require("express");
const router = express.Router();

const Todo = require("../models/Todo");


// GET all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});


// ADD todo
router.post("/", async (req, res) => {
  const newTodo = new Todo({
    text: req.body.text,
  });

  const savedTodo = await newTodo.save();
  res.json(savedTodo);
});


// DELETE todo
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});


// TOGGLE complete
router.put("/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  todo.completed = !todo.completed;

  const updatedTodo = await todo.save();

  res.json(updatedTodo);
});

module.exports = router;