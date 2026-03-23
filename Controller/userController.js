const bcrypt = require("bcrypt");
const user = require("../schema/userSchema");
const { generateOtp, forwardEmail } = require("../libraries/sendMail");
// creating a user
const createUser = async (req, res) =>{
    const {name, email, password, phoneNumber} = req.body;

    if (!name || !email || !password || !phoneNumber) {
        res.status(400).json({mess: `all field are required`})
    };

    try {
        const hashPassword = await bcrypt.hash(password, 10);

        const {otp, otpInvalid} = generateOtp();
        const time = Date.now();
        const User = new user({...req.body, password: hashPassword, otp, otpInvalid, lateOtpSent: time});
        await User.save();

        try {
            const mailObj = {
                mailFrom: `tasker ${process.env.Email}`,
                mailTo: email,
                subject: `required otp`,
                body: `
                <h1>welcome to tasker, were managing task is our priority</h1>
                <p>this is the required otp ${otp} needed to complete your signup</p>
                <p>don't share with anyone</p>
                `
            }

            const info = await forwardEmail(mailObj);
            console.log(info);
        } catch (error) {
            res.status(500).json(error.message)
        }
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json(error.message)
    }
}

// get all user
const getAllUser = async (req, res)=>{
    try {
        const User = await user.find();
        if (!User) {
            res.status(400).json({mess: `users are not created yet`})
        }
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json(error.message);
    }
    
}
// get a user
const getUser = async (req, res)=>{
    const {id} = req.params;
    
    try {
        const User = await user.findById(id)
        if (!User) {
            res.status(400).json({mess: `user not found`})
        }
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json(error.message);
    }
    
}

// update user
const updateUser = async (req, res) =>{
    const {name, email, password, phoneNumber} = req.body;
    const {id} = req.params;

    try {
        const User = await user.findByIdAndUpdate(id, {name, email, password, phoneNumber}, {new: true})
        if (!User) {
            res.status(400).json({mess: `user not found and can't be update`})
        }
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json(error.message);
    }
}

// delete user 
const deleteUser = async (req, res) =>{
    const {id} = req.params;

    try {
        const User = await user.findByIdAndDelete(id);
        if (!User) {
            res.status(400).json({mess: `user not found and can't be deleted`})
        }
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json(error.message);
    }

}

module.exports = {
    createUser,
    getAllUser,
    getUser,
    updateUser,
    deleteUser
}