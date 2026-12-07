import mongoose from "mongoose";
import TodosDao from "./dao";
export default function Lab6(app) {
  const dao = TodosDao();
  const status = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    res.json({
      mongo: mongoose.connection.readyState === 1,
      database: configured ? mongoose.connection.name : "not configured",
      note: configured
        ? "DATABASE_CONNECTION_STRING is set."
        : "DATABASE_CONNECTION_STRING is not set.",
    });
  };
  const findAllTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed) {
      const todos = await dao.findTodosByCompleted(completed);
      res.json(todos);
      return;
    }
    const todos = await dao.findAllTodos();
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    const status = await dao.updateTodo(todoId, req.body);
    res.send(status);
  };
  const deleteTodo = async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  };
  app.get("/lab6/status", status);
  app.get("/lab6/todos", findAllTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
