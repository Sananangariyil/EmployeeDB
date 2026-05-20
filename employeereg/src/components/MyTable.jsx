import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Container, Table, Navbar, Button } from 'react-bootstrap'
import { Link} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './MyTable.css'

function MyTable() {

  const [registration, setRegistration] = useState([])

  const fetchData = async () => {
    try {
      const result = await axios.get('http://localhost:5000/getallemployees')
      setRegistration(result.data.data)
    } catch (error) {
      console.log(error)
    }
  }

  const deletedata=async(id)=>{
    try {
      console.log(id,'iidd');
      
    
      const result=await axios.delete(`http://localhost:5000/deleteemployee/${id}`)
      console.log(result);
      
      fetchData()
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <Navbar className="custom-navbar">
        <Container className="d-flex justify-content-between">
          <Navbar.Brand className="brand">
            Employee Register
          </Navbar.Brand>

          <Link to="/add">
            <Button className="add-btn">
              Add More
            </Button>
          </Link>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Table bordered hover responsive>
          <thead className="table-dark text-center">
            <tr>
              <th>NO.</th>
              <th>NAME</th>
              <th>DESIGNATION</th>
              <th>SALARY</th>
              <th>AGE</th>
              <th></th>
              <th></th>
            </tr>
          </thead>

          <tbody className="text-center">
            {registration.map((emp, index) => (
              <tr key={emp._id}>
                <td>{index + 1}</td>
                <td>{emp.name}</td>
                <td>{emp.designation}</td>
                <td>{emp.salary}</td>
                <td>{emp.age}</td>
                <td>
                  <Link to={`/edit/${emp._id}`}>
                  <Button size="sm" variant="primary">
                    Edit
                  </Button></Link>
                </td>
                <td>
                  <Button size="sm" variant="danger" onClick={()=>deletedata(emp._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>

        </Table>
      </Container>

    </div>
  )
}

export default MyTable