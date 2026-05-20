import mongoose from "mongoose";
import express from "express";
import cors from 'cors';
import employeedata from "./model/employee.js";


mongoose.connect("mongodb://localhost:27017/employee")
.then(()=>{console.log("mongoDB connection successfully");
})  
.catch((error)=>{console.log("mongoDB connection error");
})
const server=express() 
server.use(express.json())
server.use(cors({origin:"http://localhost:5173"}))
server.listen(5000,()=>{console.log("port 5000");   //server run
})



server.post("/addemployee",async(req,res)=>{
console.log(req.body)
const{name,designation,salary,age}=req.body  //destructure
try {
   const exist=await employeedata.findOne({name}) 
   if(exist){
    return res.status(400).json({message:"employee allready exist"})
   }
   else{
    const newemployee=new employeedata({name,designation,salary,age})
    await newemployee.save()
    res.status(200).json({message:"data successfully added"})
   }
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}
)


server.get('/getallemployees',async(req,res)=>{
    // console.log(req.body);
    try {
        const resultdata=await employeedata.find()
            res.status(200).json({data:resultdata})
    
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
    } 
    
})

server.get('/getmyemployee/:id',async(req,res)=>{
    try {
        const id=req.params.id
        console.log(id);
        const user= await employeedata.findById(id)
        console.log(user);
        res.status(200).json({user})
        
         
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'error getting details'})
         
    }
})



server.put("/editemployee/:id",async(req,res)=>{
const{name,designation,salary,age}=req.body  //destructure
const id=req.params.id
try {
   const edit= await employeedata.findByIdAndUpdate(id,{
    name,age,designation,salary
   })
    res.status(200).json({message:'data updated'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}
)


server.delete("/deleteemployee/:id",async(req,res)=>{
const id=req.params.id
try {
   const deletedata= await employeedata.findByIdAndDelete(id)
    res.status(200).json({message:'data deleted'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}
)