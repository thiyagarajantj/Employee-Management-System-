import React, { useEffect, useState } from 'react'
import axios from 'axios'
import newproject from '..//..//assets/newproject.jpeg'
import newemployee from '..//..//assets/newmember.jpeg'
import '../hr-Dashboard/Dashhome.css'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import HourglassDisabledIcon from '@mui/icons-material/HourglassDisabled';
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
export const Dashhome = () => {

    const nav = useNavigate()

    const [pendingCount, setPendingCount] = useState(0)
    const [processCount, setProcessCount] = useState(0)
    const [completedCount, setCompletedCount] = useState(0)

    const [employeeGrowth, setEmployeeGrowth] = useState([])

    // PROJECT STATUS COUNT
    const getProjects = async () => {

        try {

            const res = await axios.get("http://localhost:3000/employees")

            const data = res.data

            const pending = data.filter((val) => val.status === "Pending")
            const process = data.filter((val) => val.status === "In Process")
            const completed = data.filter((val) => val.status === "Completed")

            setPendingCount(pending.length)
            setProcessCount(process.length)
            setCompletedCount(completed.length)

        }
        catch (err) {
            console.log(err)
        }

    }


    // EMPLOYEE GROWTH GRAPH
    const getEmployeeGrowth = async () => {

        try {

            const res = await axios.get("http://localhost:3000/users")

            const users = res.data

            const weekData = {}

            users.forEach((user) => {

                const date = new Date(user.createdAt || user.date)

                const firstDay = new Date(date.getFullYear(), 0, 1)
                const week = Math.ceil((((date - firstDay) / 86400000) + firstDay.getDay() + 1) / 7)

                const weekName = "Week " + week

                if (!weekData[weekName]) {
                    weekData[weekName] = 0
                }

                weekData[weekName]++

            })

            const chartData = Object.keys(weekData).map((week) => ({
                week: week,
                employees: weekData[week]
            }))

            setEmployeeGrowth(chartData)

        }
        catch (err) {
            console.log(err)
        }

    }


    useEffect(() => {
        getProjects()
        getEmployeeGrowth()
    }, [])



    return (

        <div className="dash-homemain-container">

            <div className="dash-home-container">

                <div className="s">
                    <div className='dash-home-section1'>

                    <div
                        className='dash-home-card1'
                        onClick={() => nav('/new-project')}
                    >

                        <img
                            src={newproject}
                            alt=""
                            className='newproject-img'
                        />

                        <p> <AddCircleOutlineIcon />Add Project</p>

                    </div>


                    <div
                        className='dash-home-card2'
                        onClick={() => nav('/newregis')}
                    >

                        <img
                            src={newemployee}
                            alt=""
                            className='newemployee-img'
                        />

                        <p><AddCircleOutlineIcon />Add Employee</p>

                    </div>

                </div>
                </div>

                <div className="dash-home-chart">

                    <h3 className='grp-t'>Employee Growth (Weekly)</h3>

                    <ResponsiveContainer width="100%" >
                    <LineChart data={employeeGrowth}  className='linechart'>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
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


            </div>


            {/* EMPLOYEE GROWTH GRAPH */}
            



            <div className='dash-home-section2'>
                


                <div>
                    <div ><RunningWithErrorsIcon className='ip-icon' /></div>
                    <p className='fp'>Project Pending</p>
                    <p className='sp'>Count : {pendingCount}</p>

                </div>


                <div>
                    <div ><HourglassDisabledIcon className='ip-icon' /></div>
                    <p className='fp'>Project In Process</p>
                    <p className='sp'>Count : {processCount}</p>

                </div>


                <div>
                    <div ><DoneAllIcon className='ip-icon' /></div>
                    <p className='fp'>Project Completed</p>
                    <p className='sp'>Count : {completedCount}</p>

                </div>

            </div>

        </div>

    )
}