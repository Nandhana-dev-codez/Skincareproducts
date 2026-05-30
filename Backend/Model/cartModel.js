const mongoose =require("mongoose")
const { stringify } = require("node:querystring")
const cartSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    quantity:{
        type:Number,
        default:0
    }
})
module.exports = mongoose.model("cart",cartSchema)
