const nodemailer = require("nodemailer");
const crypto = require("crypto");

const generateOtp = () =>{
    return{
        otp: Math.floor(100000 + Math.random() * 900000).toString(),
        otpInvalid: new Date(Date.now() + 5 * 60 * 1000)
    }
}

const forwardEmail = async ({mailFrom, mailTo, subject, body})=>{
    const transporter = nodemailer.createTransport({
        host: process.env.HOST,
        port: process.env.PORT,
        secure: true,
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASS
        }
    });

    const info = await transporter.sendMail({
        from: mailFrom,
        to: mailTo,
        subject,
        html: body
    })
    return info;
}

module.exports = {
    generateOtp, forwardEmail
}