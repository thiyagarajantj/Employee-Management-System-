import axios from "axios"
import React, { useEffect, useState } from "react"
import '..//.//hr-Dashboard/leaveadmin.css'

export const LeaveAdmin = () => {

    const [allleaves, setAllLeaves] = useState([])

    // GET leaves
    const handleget = async () => {
        const res = await axios.get("http://localhost:3000/leaves")
        setAllLeaves(res.data)
    }

    useEffect(() => {
        handleget()
    }, [])

    // UPDATE STATUS
    const updateStatus = async (id, status) => {
        const target = allleaves.find(l => l._id === id)
        await axios.patch(`http://localhost:3000/leaves/${id}`, { status })

        // notify
        await axios.post('http://localhost:3000/notifications', {
            employeeId: target?.employeeId,
            type: 'leave',
            status,
            message: `Leave request for ${target?.name} (${target?.employeeId}) has been ${status}`
        })

        handleget()
    }

    return (
        <div className="leave-page">
            <p className="l-t"><b>Leave Request</b></p>
            <div className="leave-table-wrapper">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Employee ID</th>
                            <th>Leave Type</th>
                            <th>Reason</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allleaves.map((val) => (
                            <tr key={val._id}>
                                <td>{val.name}</td>
                                <td>{val.employeeId}</td>
                                <td>{val.leaveType}</td>
                                <td>{val.reason}</td>
                                <td>{val.fromDate}</td>
                                <td>{val.toDate}</td>
                                <td>
                                    {val.status === "Pending" ? (
                                        <div className="leave-action-btns">
                                            <button onClick={() => updateStatus(val._id, "Rejected")}>Reject</button>
                                            <button onClick={() => updateStatus(val._id, "Accepted")}>Accept</button>
                                        </div>
                                    ) : (
                                        <span className={`status-badge ${val.status.toLowerCase()}`}>{val.status}</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}