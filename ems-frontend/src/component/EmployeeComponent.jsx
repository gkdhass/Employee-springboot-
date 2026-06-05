import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    createEmployee,
    getEmployee,
    updateEmployee
} from '../services/EmployeeService';

const EmployeeComponent = () => {

    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {

        if (id) {

            getEmployee(id)
                .then((response) => {

                    setFirstname(response.data.firstname);
                    setLastname(response.data.lastname);
                    setEmail(response.data.email);

                })
                .catch(error => {
                    console.error(error);
                });
        }

    }, [id]);

    function saveOrUpdateEmployee(e) {

        e.preventDefault();

        const employee = {
            firstname,
            lastname,
            email
        };

        if (id) {

            updateEmployee(id, employee)
                .then(() => {
                    navigate('/');
                })
                .catch(error => {
                    console.error(error);
                });

        } else {

            createEmployee(employee)
                .then(() => {
                    navigate('/');
                })
                .catch(error => {
                    console.error(error);
                });
        }
    }

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-7">

                    <div className="card p-4">

                        {
                            id ? (
                                <h2 className="text-center update-title mb-4">
                                    Update Employee
                                </h2>
                            ) : (
                                <h2 className="text-center add-title mb-4">
                                    Add Employee
                                </h2>
                            )
                        }

                        <form>

                            <div className="mb-3">
                                <label className="form-label">
                                    First Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter First Name"
                                    value={firstname}
                                    onChange={(e) => setFirstname(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Last Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Last Name"
                                    value={lastname}
                                    onChange={(e) => setLastname(e.target.value)}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <button
                                className="btn btn-success"
                                onClick={saveOrUpdateEmployee}
                            >
                                Save Employee
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default EmployeeComponent;