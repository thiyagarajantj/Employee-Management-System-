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

        await axios.patch(`http://localhost:3000/leaves/${id}`, {
            status: status
        })

        // refresh list
        handleget()
    }

    return (
        <div>
              <p className="l-t"><b>Leave Request</b></p>

            {
                allleaves.map((val) => (

                    <table className="table">
                        <thead className="thead">
                            <tr>
                                <th className="th1">Name</th>
                                <th className="th2">EmployeeID</th>
                                <th className="th3">LeaveType</th>
                                <th className="th4">Reason</th>
                                <th className="th5">From</th>
                                <th className="th6">To</th>
                                <th className="th7">Status</th>
                            </tr>
                        </thead>
                        <tbody className="tbody">
                            <tr key={val.id} >

                              

                                <td>{val.name} </td>
                                <td>{val.employeeId}</td>

                                <td>{val.leaveType}</td>

                                <td> {val.reason}</td>

                                <td>
                                    <p> {val.fromDate}</p>
                                    
                                </td>
                                <td><p> {val.toDate}</p></td>

                                {/* STATUS LOGIC */}

                                {val.status === "Pending" ? (
                                    <div>
                                        <button
                                            onClick={() => updateStatus(val._id, "Rejected")}
                                        >
                                            Reject
                                        </button>

                                        <button
                                            onClick={() => updateStatus(val._id, "Accepted")}
                                        >
                                            Accept
                                        </button>
                                    </div>
                                ) : (
                                    < td className="sts">{val.status}</td>
                                )}

                            </tr>

                        </tbody>
                    </table>
                ))
            }

        </div>
    )
}