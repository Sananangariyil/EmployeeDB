import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Registration from './components/Registration'
import MyTable from './components/MyTable'
import { Route, Router, Routes } from 'react-router-dom';
import Edit from './components/Edit';


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<MyTable/>}></Route>
        <Route path='/add' element={<Registration/>}></Route>
        <Route path='/edit/:id' element={<Edit/>}></Route>
      </Routes>
    </>
  )
}

export default App
