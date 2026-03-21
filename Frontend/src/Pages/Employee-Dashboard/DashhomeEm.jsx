import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './DashhomeEm.css'
import AssignmentIcon from '@mui/icons-material/Assignment'
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors'
import DoneAllIcon from '@mui/icons-material/DoneAll'

export const DashhomeEm = () => {

  const [user, setUser] = useState(null)
  const [totalCount, setTotalCount] = useState(0)
  const [inProcessCount, setInProcessCount] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (!stored) return

    const data = JSON.parse(stored)
    const details = Array.isArray(data) ? data[0] : data
    setUser(details)

    // fetch projects for this employee
    axios.get('http://localhost:3000/employees')
      .then(res => {
        const myProjects = res.data.filter(p => p.employeeId === details.employeeId)
        setTotalCount(myProjects.length)
        setInProcessCount(myProjects.filter(p => p.status === 'In Process').length)
        setCompletedCount(myProjects.filter(p => p.status === 'Completed').length)
      })
      .catch(err => console.log(err))
  }, [])

  if (!user) return null

  return (
    <div className='em-home-container'>

      {/* PROFILE BANNER */}
      <div className='em-profile-banner'>

        <div className='em-profile-info'>
          <div className='em-profile-name'>{user.firstName} {user.lastName}</div>
          <div className='em-profile-sub'>
            <span>{user.designation}</span>
            <span className='em-divider'>|</span>
            <span>{user.employeeType}</span>
          </div>
          <p className='em-profile-desc'>
            {user.experience === 'Fresher'
              ? `${user.designation} in ${user.department} — Fresher`
              : `${user.designation} in ${user.department} — ${user.experience} experience`
            }
          </p>
          <div className='em-profile-meta'>
            <span className='em-meta-chip'>ID: {user.employeeId}</span>
            <span className='em-meta-chip'>{user.department}</span>
            <span className='em-meta-chip'>{user.team}</span>
          </div>
        </div>

        <div className='em-profile-img-wrap'>
          <img src={user.image} alt={user.firstName} className='em-profile-img' />
        </div>

      </div>

      {/* STAT CARDS */}
      <div className='em-stat-cards'>

        <div className='em-stat-card'>
          <div className='em-stat-icon em-icon-total'>
            <AssignmentIcon />
          </div>
          <div className='em-stat-info'>
            <p className='em-stat-label'>Total Projects</p>
            <p className='em-stat-count'>{totalCount}</p>
          </div>
        </div>

        <div className='em-stat-card'>
          <div className='em-stat-icon em-icon-process'>
            <RunningWithErrorsIcon />
          </div>
          <div className='em-stat-info'>
            <p className='em-stat-label'>In Process</p>
            <p className='em-stat-count'>{inProcessCount}</p>
          </div>
        </div>

        <div className='em-stat-card'>
          <div className='em-stat-icon em-icon-done'>
            <DoneAllIcon />
          </div>
          <div className='em-stat-info'>
            <p className='em-stat-label'>Completed</p>
            <p className='em-stat-count'>{completedCount}</p>
          </div>
        </div>

      </div>

    </div>
  )
}
