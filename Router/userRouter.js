const express = require("express");
const { createUser, getAllUser, updateUser, deleteUser, getUser } = require("../Controller/userController");
const userRouter = express.Router();


userRouter.post("/user", createUser);
userRouter.get("/alluser", getAllUser);
userRouter.get("/user/:id", getUser)
userRouter.put("/user", updateUser)
userRouter.delete("/user/:id", deleteUser)

module.exports = userRouter;