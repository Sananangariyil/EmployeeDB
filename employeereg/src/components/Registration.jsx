import React, { useState } from 'react'
import axios from 'axios';
import './Registration.css'
import Button from 'react-bootstrap/Button';
import Nav from 'react-bootstrap/Nav';
import { Link, useNavigate } from 'react-router-dom';

function Registration() {
  const [name,setname]=useState();
  const [designation,setdesignation]=useState();
  const [salary,setsalary]=useState();
  const [age,setage]=useState();
  const navigate=useNavigate()
   
  const addemployee=async(event)=>{
    event.preventDefault()
    console.log("uuu");

    console.log(name);
    console.log(designation);
    console.log(salary);
    console.log(age);

    const body={name,designation,salary,age}
     
    try {
      const result=await axios.post("http://localhost:5000/addemployee",body)
      console.log(result);
      navigate('/')
      
    } catch (error) {
      console.log(error);
      
    }
  }

  return (
    <>
    <Nav>
      <Link to={'/'}>
        <Button variant="outline-light" className='home'>Home</Button> </Link>
    </Nav>
    <div className="container">
      <form className="form-box" onSubmit={addemployee}>
        <h1>Registration Form</h1>

        <label>Employee Name</label>
        <input type='text' placeholder='Enter employee name'
          onChange={(e) => setname(e.target.value)} />

        <label>Designation</label>
        <input type='text' placeholder='Enter designation'
          onChange={(e) => setdesignation(e.target.value)} />

        <label>Salary</label>
        <input type='number' placeholder='Enter salary'
          onChange={(e) => setsalary(e.target.value)} />

        <label>Age</label>
        <input type='number' placeholder='Enter age'
          onChange={(e) => setage(e.target.value)} />

        <button type="submit" >REGISTER</button>
      </form>
    </div>
    </>
  )
}

export default Registration
