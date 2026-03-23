const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const user = require("../schema/userSchema");
const signIn = async (req, res) =>{
    const {email, password} = req.body;
    if (!email || !password) {
        res.status(400).json({mess: `email and password not found, proceed to registering`})
    }

    try {
        const existUser = await user.findOne({email});
        if (!existUser) {
            res.status(401).json({mess: `user not registered yet`})
        }

        const comparePassword = await bcrypt.compare(password, existUser.password);
        if (!comparePassword) {
            res.status(401).json({mess: `invalid email or password`})
        }

        // res.status(200).json({mess: `login successful`})

        const getToken = (id) =>{
            return jwt.sign({id}, process.env.JWT, {expiresIn: "30min"} )
        }

        const token = getToken(existUser._id);

        return res.cookie("token", 
                        token,   
                        {httpOnly: true, sameSite: "strict"})
                    .status(200)
                    .json({mess: `login successful`})
    } catch (error) {
        res.status(500).json(error.message);
    }
}

module.exports = signIn