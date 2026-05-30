const mongoose =require('mongoose')
const connectDB=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/skincare");
        console.log("MongoDB connected");

    }
    catch (err) {
        console.log("DB Error");
    }
   
};
module.exports=connectDB;