const jwt = require("jsonwebtoken");
const user = require("../schema/userSchema");
const middleWare = async (req, res, next) =>{
    const token = req.cookies.token;
    const jsonwebtoken = process.env.JWT;

    if(!token){
        res.status(401).json({mess: `token not generated, sign in to generate`})
    }

    try {
        const verifiedToken = jwt.verify(token, jsonwebtoken);
        if (!verifiedToken) {
            res.status(401).json({mess: `invalid secret`})
        }

        const User = await user.findById({_id: verifiedToken.id}).select("-password");
        if (!User) {
            res.status(401).json({mess: `invalid token`})
        }

        req.user = User
        next()
    } catch (error) {
        res.status(500).json(error.message)
    }
}

module.exports = middleWare;