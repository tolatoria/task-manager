const mongoose = require("mongoose");

const connection = async () =>{
    try {
        console.log(`connecting to database.....`);
        await mongoose.connect(process.env.dbConnection);
        console.log(`connected successfully 😁😁`)
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connection;