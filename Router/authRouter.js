const express = require("express");
const signIn = require("../Controller/authController");
const signInRoute = express.Router();

signInRoute.post("/signin", signIn);

module.exports = signInRoute