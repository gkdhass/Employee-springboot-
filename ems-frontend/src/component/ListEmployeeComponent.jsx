import React, { useEffect, useState } from 'react';
import {
    listEmployees,
    deleteEmployee
} from '../services/EmployeeService';

import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    function getAllEmployees() {
        listEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }

    function addNewEmployee() {
        navigate('/add-employee');
    }

    function editEmployee(id) {
        navigate(`/edit-employee/${id}`);
    }

    function removeEmployee(id) {

        if (window.confirm("Are you sure you want to delete this employee?")) {

            deleteEmployee(id)
                .then(() => {
                    getAllEmployees();
                })
                .catch((error) => {
                    console.error(error);
                });
        }
    }

    return (
        <div className="container-fluid py-4">

            <h1 className="page-title text-center">
                List of Employees
            </h1>

            <div className="text-center mb-4">
                <button
                    className="btn btn-primary btn-lg"
                    onClick={addNewEmployee}
                >
                    Add Employee
                </button>
            </div>

            <div className="table-responsive">

                <table className="table table-bordered table-hover">

                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            employees.map((employee) => (
                                <tr key={employee.id}>

                                    <td>{employee.id}</td>
                                    <td>{employee.firstname}</td>
                                    <td>{employee.lastname}</td>
                                    <td>{employee.email}</td>

                                    <td className="text-center">

                                        <button
                                            className="btn btn-info me-2"
                                            onClick={() =>
                                                editEmployee(employee.id)
                                            }
                                        >
                                            Update
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() =>
                                                removeEmployee(employee.id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>
                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default ListEmployeeComponent;