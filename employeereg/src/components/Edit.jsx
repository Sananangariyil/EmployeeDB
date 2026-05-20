import React, { useEffect, useState } from 'react'
import './Edit.css'
import { Button, Nav } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

function Edit() {
  
  const [name,setname]=useState();
  const [designation,setdesignation]=useState();
  const [salary,setsalary]=useState();
  const [age,setage]=useState();
  const navigate= useNavigate()
  

  const id=useParams().id
  console.log(id);
  
  const fetchdata=async()=>{
    try {
      const result=await axios.get(`http://localhost:5000/getmyemployee/${id}`)
      const myuser=result.data.user;

      setname(myuser.name)
      setdesignation(myuser.designation)
      setage(myuser.age)
      setsalary(myuser.salary)
    } catch (error) {
      console.log(error);
      
    }
  }


  const editdata=async()=>{
    try {
      const body={name,age,salary,designation}
      const result=await axios.put(`http://localhost:5000/editemployee/${id}`,body)
      navigate('/')
       
    } catch (error) {
      console.log(error);
      
    }
  }


 useEffect(()=>{
  fetchdata()
 },[])
  return (
    <>
    <Nav>
      <Link to={'/'}>
        <Button variant="outline-light" className='search'>Home</Button> </Link>
    </Nav>
    <div className='editdiv'>
    <form className="box">
        <h2>UPDATE THE REGISTRATION</h2>

        <label className='label1'>Employee Name</label>
        <input type='text' placeholder='Enter employee name' value={name} onChange={(e)=>setname(e.target.value)} />

        <label className='label1'>Designation</label>
        <input type='text' placeholder='Enter designation' value={designation} onChange={(e)=>setdesignation(e.target.value)}/>

        <label className='label1'>Salary</label>
        <input type='number' placeholder='Enter salary' value={salary} onChange={(e)=>setsalary(e.target.value)}/>

        <label className='label1'>Age</label>
        <input type='number' placeholder='Enter age' value={age} onChange={(e)=>setage(e.target.value)}/>

        <Button onClick={()=>editdata()}>Edit Employee</Button>
      </form>
      
    </div>
    </>
  )
}

export default Edit
