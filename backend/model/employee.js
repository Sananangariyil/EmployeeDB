import mongoose, { Schema } from "mongoose";

const employee=new Schema({
    name:{type:String,required:true},
    designation:{type:String,required:true},
    salary:{type:Number,required:true},
    age:{type:Number,required:true}
})
const employeedata=mongoose.model('Employee',employee)
export default employeedata;
