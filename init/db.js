const mongoose =require("mongoose");
const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGOURL)
        console.log("connect to db");
    } catch (error) {
        console.log(error);
    }
}
module.exports = { connectDb };