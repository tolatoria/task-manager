const express = require("express");
const { otpController, otpResend} = require("../Controller/otpController");

const otpRouter = express.Router();

otpRouter.post("/otpVerify", otpController);
otpRouter.post("/otpResend", otpResend);

module.exports = otpRouter