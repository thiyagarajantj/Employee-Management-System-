import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Notification.css'
import NotificationsIcon from '@mui/icons-material/Notifications'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

export const Notification = () => {

    const [notifs, setNotifs] = useState([])

    const fetchNotifs = async () => {
        try {
            const res = await axios.get('http://localhost:3000/notifications')
            setNotifs(res.data)
        } catch (err) { console.log(err) }
    }

    useEffect(() => { fetchNotifs() }, [])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/notifications/${id}`)
            setNotifs(prev => prev.filter(n => n._id !== id))
        } catch (err) { console.log(err) }
    }

    const timeAgo = (date) => {
        const diff = Date.now() - new Date(date)
        const m = Math.floor(diff / 60000)
        if (m < 1) return 'Just now'
        if (m < 60) return `${m}m ago`
        const h = Math.floor(m / 60)
        if (h < 24) return `${h}h ago`
        return `${Math.floor(h / 24)}d ago`
    }

    const statusColor = (n) => {
        if (n.type === 'leave') return 'notif-dot orange'
        if (n.status === 'Complete') return 'notif-dot green'
        if (n.status === 'In Process') return 'notif-dot yellow'
        return 'notif-dot blue'
    }

    return (
        <div className='notif-container'>

            <div className='notif-header'>
                <div className='notif-title-wrap'>
                    <NotificationsIcon className='notif-icon' />
                    <h2 className='notif-title'>Notifications</h2>
                    {notifs.length > 0 && (
                        <span className='notif-count'>{notifs.length}</span>
                    )}
                </div>
                {notifs.length > 0 && (
                    <button className='notif-clear-btn' onClick={async () => {
                        await Promise.all(notifs.map(n => axios.delete(`http://localhost:3000/notifications/${n._id}`)))
                        setNotifs([])
                    }}>
                        Clear All
                    </button>
                )}
            </div>

            <div className='notif-list'>
                {notifs.length === 0 ? (
                    <div className='notif-empty'>
                        <NotificationsIcon style={{ fontSize: '2.5rem', color: '#ddd' }} />
                        <p>No notifications yet</p>
                    </div>
                ) : (
                    notifs.map(n => (
                        <div className='notif-item' key={n._id}>
                            <span className={statusColor(n)} />
                            <div className='notif-body'>
                                <p className='notif-msg'>{n.message}</p>
                                <p className='notif-time'>{timeAgo(n.createdAt)}</p>
                            </div>
                            <button className='notif-del-btn' onClick={() => handleDelete(n._id)}>
                                <DeleteOutlineIcon fontSize='small' />
                            </button>
                        </div>
                    ))
                )}
            </div>

        </div>
    )
}
