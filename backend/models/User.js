const mongoose = require('mongoose');

//Schema
const userSchema = new mongoose.Schema({
    name:{type: String , required:true},
    email:{type:String , required:true , unique:true},
    password:{type:String , required:true},
    profileImageUrl:{type:String, default:null},
    role:{type:String, enum:["admin","member"],default:"member"}//Role-based access

},{timestamps:true}
); 

//Model
module.exports = mongoose.model("User", userSchema);