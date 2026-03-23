const express = require("express");
const middleWare = require("../middleWare/authMiddleware");
const { createTask, getAllTask, getTask, updateTask, deleteTask } = require("../Controller/taskController");
// const { createUser, getAllUser, updateUser, deleteUser, getUser } = require("../Controller/userController");
const taskRouter = express.Router();


taskRouter.post("/task", middleWare, createTask);
taskRouter.get("/alltask", getAllTask);
taskRouter.get("/task/:id", getTask)
taskRouter.put("/task/:id",middleWare, updateTask)
taskRouter.delete("/task/:id", middleWare, deleteTask)

module.exports = taskRouter;