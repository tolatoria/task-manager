const express = require("express");
const connection = require("./connection/dbConnection");
const userRouter = require("./Router/userRouter");
const cookieParser = require("cookie-parser");
const signInRoute = require("./Router/authRouter");
const taskRouter = require("./Router/taskRouter");
const otpRouter = require("./Router/otpRouter");


require("dotenv").config();
connection();

const port = process.env.portNumber || 4000;
const server = express();

server.use(express.json());
server.use(express.urlencoded({extended: true}))
server.use(cookieParser());

server.use("/api", userRouter);
server.use("/api", signInRoute);
server.use("/api", taskRouter);
server.use("/api", otpRouter);



server.listen(port, ()=>{
    console.log(`the port ${port} is actively listening`)
});