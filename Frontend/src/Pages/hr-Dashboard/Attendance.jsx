import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Attendance.css'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import LoginIcon from '@mui/icons-material/Login'
import LogoutIcon from '@mui/icons-material/Logout'

export const Attendance = () => {

    const [records, setRecords] = useState([])
    const [search, setSearch] = useState('')

    const fetchRecords = async () => {
        try {
            const res = await axios.get('http://localhost:3000/attendance')
            setRecords(res.data)
        } catch (err) { console.log(err) }
    }

    useEffect(() => { fetchRecords() }, [])

    const fmt = (iso) => {
        if (!iso) return '—'
        return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    }

    const duration = (login, logout) => {
        if (!login || !logout) return '—'
        const diff = new Date(logout) - new Date(login)
        const h = Math.floor(diff / 3600000)
        const m = Math.floor((diff % 3600000) / 60000)
        return `${h}h ${m}m`
    }

    const filtered = records.filter(r =>
        r.employeeId?.toLowerCase().includes(search.toLowerCase()) ||
        r.name?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className='att-container'>

            <div className='att-header'>
                <div className='att-title-wrap'>
                    <AccessTimeIcon className='att-title-icon' />
                    <h2 className='att-title'>Attendance</h2>
                </div>
                <input
                    className='att-search'
                    placeholder='Search by ID or name...'
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {/* DESKTOP TABLE */}
            <div className='att-table-wrap'>
                <table className='att-table'>
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Date</th>
                            <th><LoginIcon fontSize='small' /> Login</th>
                            <th><LogoutIcon fontSize='small' /> Logout</th>
                            <th>Duration</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr><td colSpan={7} className='att-empty'>No records found</td></tr>
                        ) : (
                            filtered.map(r => (
                                <tr key={r._id}>
                                    <td>{r.employeeId}</td>
                                    <td>{r.name}</td>
                                    <td>{r.date}</td>
                                    <td>{fmt(r.loginTime)}</td>
                                    <td>{fmt(r.logoutTime)}</td>
                                    <td>{duration(r.loginTime, r.logoutTime)}</td>
                                    <td>
                                        <span className={r.logoutTime ? 'att-badge present' : 'att-badge active'}>
                                            {r.logoutTime ? 'Present' : 'Active'}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* MOBILE CARDS */}
            <div className='att-cards'>
                {filtered.length === 0 ? (
                    <p className='att-empty'>No records found</p>
                ) : (
                    filtered.map(r => (
                        <div className='att-card' key={r._id}>
                            <div className='att-card-top'>
                                <div>
                                    <p className='att-card-name'>{r.name}</p>
                                    <p className='att-card-id'>{r.employeeId} · {r.date}</p>
                                </div>
                                <span className={r.logoutTime ? 'att-badge present' : 'att-badge active'}>
                                    {r.logoutTime ? 'Present' : 'Active'}
                                </span>
                            </div>
                            <div className='att-card-times'>
                                <span>🟢 {fmt(r.loginTime)}</span>
                                <span>🔴 {fmt(r.logoutTime)}</span>
                                <span>⏱ {duration(r.loginTime, r.logoutTime)}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
    )
}
