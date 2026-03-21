import axios from "axios"
import React, { useEffect, useState } from "react";
import './projectform.css';
import project_image from '..//..//.///assets/newproject.jpeg';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";

export const Projectform = () => {

    const [users, setUsers] = useState([])
    const [departments, setDepartments] = useState([])
    const [employees, setEmployees] = useState([])

    const [projectName, setProjectName] = useState("")
    const [description, setDescription] = useState("")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")

    const [selectedDepartment, setSelectedDepartment] = useState("")
    const [selectedEmployee, setSelectedEmployee] = useState("")

    var nav= useNavigate()

    const getUsers = async () => {

        try {

            const res = await axios.get("http://localhost:3000/users")

            setUsers(res.data)

            const dept = [...new Set(res.data.map((u) => u.department))]

            setDepartments(dept)

        } catch (err) {

            console.log(err)

        }

    }
    useEffect(() => {

        getUsers()

    }, [])
    const handleDepartment = (dept) => {

        setSelectedDepartment(dept)

        const filteredEmployees = users.filter(
            (emp) => emp.department === dept
        )

        setEmployees(filteredEmployees)

    }
    var handleSubmit = async (e) => {
        e.preventDefault();
        alert("ertyu")
        if (!selectedEmployee) {
            alert("Select Employee")
            return
        }
        const data = {
            department: selectedDepartment,
            projectName: projectName,
            description: description,
            startDate: startDate,
            endDate: endDate,
            employeeId: selectedEmployee
        }
        console.log(data);
        try {
            await axios.post("http://localhost:3000/create-project", data)
            alert("Project Assigned Successfully")
            console.log(data);
            setProjectName("")
            setDescription("")
            setStartDate("")
            setEndDate("")
            setSelectedDepartment("")
            setSelectedEmployee("")
            setEmployees([])

        } catch (err) {

            console.log(err)

        }

    }



    return (

        <div className="project-form-container">
            
            <div className="project-img">
                <p className="back" onClick={()=>nav(-1)}><ArrowBackIcon className="back-icon"/></p>
                <img src={project_image} alt="" className="pr-img" />
            </div>
            <div className="project-form">
                <form action="" onSubmit={handleSubmit} className="form">
                    <h2>Create Project</h2>
                    <br />
                    <input
                        type="text"
                        placeholder="Project Name"
                        onChange={(e) => setProjectName(e.target.value)}
                        required />
                    <textarea
                        placeholder="Project Description"
                        onChange={(e) => setDescription(e.target.value)}
                        required />

                    <div className="d">
                        <input
                            type="date"
                            onChange={(e) => setStartDate(e.target.value)}
                            required />
                        <input
                            type="date"
                            onChange={(e) => setEndDate(e.target.value)}
                            required />
                    </div>
                    <div className="d">
                        <select onChange={(e) => handleDepartment(e.target.value)} >

                            <option>Select Department</option>

                            {
                                departments.map((dept, index) => (
                                    <option key={index} value={dept}>
                                        {dept}
                                    </option>
                                ))
                            }

                        </select>

                        <select onChange={(e) => setSelectedEmployee(e.target.value)} >

                            <option>Select Employee</option>

                            {
                                employees.map((emp) => (
                                    <option key={emp._id} value={emp.employeeId}>
                                        {emp.firstName} ({emp.employeeId})
                                    </option>
                                ))
                            }

                        </select>
                    </div>
                    <button type="submit">
                        Create Project
                    </button>
                </form>
            </div>
        </div>

    )

}


