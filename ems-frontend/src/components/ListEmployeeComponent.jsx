import React, { useEffect, useState } from 'react'
import { deleteEmployeeApi, listEmployees } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';


const ListEmployeeComponent = () => {
    
    const [employees, setEmployees] = useState([]);

    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [])

    function getAllEmployees(){
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.error(error)
        })
    }

    function addNewEmployee(){
        navigator("/add-employee")
    }

    function updateEmployee(id){
        navigator("/update-employee/"+id)
    }
    
    function deleteEmployee(id){

        deleteEmployeeApi(id).then((response) =>{
            getAllEmployees();
        }).catch(error =>{
            console.error(error);
        })
        
    }

    return (
        <div className='container text-'>

            <h2 className='text-center'>List of Employees</h2>
            <button className='btn btn-primary mb-2' onClick={addNewEmployee}> Add Employee</button>
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>Employee Id</th>
                        <th>Employee First Name</th>
                        <th>Employee Last Name</th>
                        <th>Employee Email id</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        employees.map(employee =>
                            <tr key ={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td>
                                    <button onClick={() => updateEmployee(employee.id)} className='btn btn-info'>Update</button>
                                    <button onClick={() => deleteEmployee(employee.id)} className='btn btn-danger ms-2'>Delete</button>
                                </td>
                            </tr>)
                    }
                </tbody>

            </table>

        </div>
    )
}

export default ListEmployeeComponent