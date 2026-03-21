import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import './Department.css'

export const Department = () => {

    const [departcount, setdepartcount] = useState([]);
    const [Userdetail, setUserdetail] = useState([]);
    const [selectDepart, setselectDepart] = useState([]);

    // get department count
    const getDepartments = async () => {

        var depart = await axios.get('http://localhost:3000/departmentcount')

        const formatted = depart.data.map((item) => ({
            department: item._id,
            employees: item.totalEmpolyees
        }))

        setdepartcount(formatted)
    }

    // click department
    const handledepart = async (department) => {

        var details = await axios.get('http://localhost:3000/users');

        const filtered = details.data.filter(
            (val) => val.department === department
        );

        setselectDepart(filtered)
    }

    useEffect(() => {
        getDepartments()
    }, [])

    return (
        <div className='d-c'>

            <p className='d-n'>Departments</p>

            <div className="depart-container">

                {
                    departcount.map((val, index) => (
                        <div
                            className='depart-box'
                            key={index}
                            onClick={() => handledepart(val.department)}
                        >

                            <p className='depart-box-name'>
                                {val.department}
                            </p>

                            <p className='depart-e-count'>
                                Employee Count : {val.employees}
                            </p>

                        </div>
                    ))
                }

            </div>


            <div className='department-s-2-cont'>

                <div className="dept-chart-wrap">
                    <ResponsiveContainer  width={400} height={300}>
                        <LineChart data={departcount} className='linechart'>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="employees"
                                stroke="#4f46e5"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>


                <div className='select-d-e'>

                    {
                        selectDepart.length > 0 ? (

                            selectDepart.map((val, index) => (
                                <div className='selct-deprt-uni'>
                                    {console.log(selectDepart)}
                                    <img src={val.image} className='img-p' />
                                    <p>{val.employeeId}</p>
                                    <p>{val.firstName}</p>
                                    <p>{val.email}</p>
                                    <p>{val.experience}</p>

                                </div>
                                
                            ))

                        ) : (

                            <p>No Employees</p>

                        )
                    }

                </div>

            </div>

        </div>
    )
}