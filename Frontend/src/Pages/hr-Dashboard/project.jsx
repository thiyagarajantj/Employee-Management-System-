import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './project.css'

export const Project = () => {

    const [projectdata, setprojectdata] = useState([]);
    var nav = useNavigate()

    var handleget = async () => {
        var pro = await axios.get('http://localhost:3000/employees');
        setprojectdata(pro.data)
       

    }

    useEffect(() => {
        handleget()
    }, [] )

    return (
        <div>
            <div className='add-project-btn'>
                <button onClick={() => nav('/new-project')}>Add Project</button>
            </div>
            <table className='tablee'>
                <thead className='theadd'>
                    <tr>
                        <th>Employee ID</th>
                        <th>Department</th>
                        <th>Project Name</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody className='tbodyy'>
                    {
                        projectdata.map((val, index) => (
                            <tr key={index}>
                                <td>{val.employeeId}</td>
                                <td>{val.department}</td>
                                <td>{val.projectName}</td>
                                <td>{val.startDate}</td>
                                <td>{val.endDate}</td>
                                <td>{val.status}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
