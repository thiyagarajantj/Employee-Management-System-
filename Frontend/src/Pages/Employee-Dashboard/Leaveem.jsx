import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Leaveem.css'

export const EmployeeLeave = () => {

  const [user, setUser] = useState(null)
  const [leaves, setLeaves] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: ''
  })

  // load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      const data = JSON.parse(stored)
      setUser(Array.isArray(data) ? data[0] : data)
    }
  }, [])

  const getLeaves = async () => {
    try {
      const res = await axios.get('http://localhost:3000/leaves')
      setLeaves(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => { getLeaves() }, [])

  const handleInput = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // clear error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.leaveType || form.leaveType === '') e.leaveType = 'Select a leave type'
    if (!form.fromDate) e.fromDate = 'From date is required'
    if (!form.toDate) e.toDate = 'To date is required'
    if (form.fromDate && form.toDate && form.toDate < form.fromDate)
      e.toDate = 'To date must be after From date'
    if (!form.reason.trim()) e.reason = 'Reason is required'
    return e
  }

  const openForm = () => {
    setForm({ leaveType: '', fromDate: '', toDate: '', reason: '' })
    setErrors({})
    setShowForm(true)
  }

  const closeForm = () => setShowForm(false)

  const sendLeaveRequest = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSubmitting(true)
    try {
      await axios.post('http://localhost:3000/leaves', {
        employeeId: user?.employeeId,
        name: user?.firstName,
        leaveType: form.leaveType,
        fromDate: form.fromDate,
        toDate: form.toDate,
        reason: form.reason,
        status: 'Pending'
      })

      // notify HR
      await axios.post('http://localhost:3000/notifications', {
        employeeId: user?.employeeId,
        type: 'leave',
        message: `${user?.firstName} (${user?.employeeId}) requested ${form.leaveType} from ${form.fromDate} to ${form.toDate}`
      })

      setShowForm(false)
      getLeaves()
    } catch (err) {
      console.log(err)
    } finally {
      setSubmitting(false)
    }
  }

  const myLeaves = leaves.filter(v => v.employeeId === user?.employeeId)

  const statusClass = (status) => {
    if (status === 'Accepted') return 'leave-status accepted'
    if (status === 'Rejected') return 'leave-status rejected'
    return 'leave-status pending'
  }

  return (
    <div className='leave-page-container'>

      {/* HEADER */}
      <div className='leave-header'>
        <h2 className='leave-title'>My Leave Requests</h2>
        <button className='leave-add-btn' onClick={openForm}>+ Add Leave</button>
      </div>

      {/* TABLE — desktop/tablet */}
      <div className='leave-table-wrap'>
        <table className='leave-table'>
          <thead>
            <tr>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {myLeaves.length === 0 ? (
              <tr>
                <td colSpan={5} className='leave-empty'>No leave requests found</td>
              </tr>
            ) : (
              myLeaves.map((val) => (
                <tr key={val._id}>
                  <td>{val.leaveType}</td>
                  <td>{val.fromDate}</td>
                  <td>{val.toDate}</td>
                  <td>{val.reason}</td>
                  <td><span className={statusClass(val.status)}>{val.status}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* CARDS — mobile only (shown via CSS) */}
      <div className='leave-cards'>
        {myLeaves.length === 0 ? (
          <p className='leave-cards-empty'>No leave requests found</p>
        ) : (
          myLeaves.map((val) => (
            <div className='leave-card' key={val._id}>
              <div className='leave-card-top'>
                <span className='leave-card-type'>{val.leaveType}</span>
                <span className={statusClass(val.status)}>{val.status}</span>
              </div>
              <div className='leave-card-dates'>
                <span>From: {val.fromDate}</span>
                <span>To: {val.toDate}</span>
              </div>
              <p className='leave-card-reason'>{val.reason}</p>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {showForm && (
        <div className='leave-modal-overlay' onClick={closeForm}>
          <div className='leave-modal' onClick={e => e.stopPropagation()}>

            <div className='leave-modal-header'>
              <h3>Leave Request</h3>
              <button className='leave-modal-close' onClick={closeForm}>✕</button>
            </div>

            <form className='leave-modal-form' onSubmit={sendLeaveRequest} noValidate>

              <div className='leave-field'>
                <label>Leave Type <span className='req'>*</span></label>
                <select name='leaveType' value={form.leaveType} onChange={handleInput}>
                  <option value=''>Select Leave Type</option>
                  <option>Sick Leave</option>
                  <option>Casual Leave</option>
                  <option>Emergency Leave</option>
                </select>
                {errors.leaveType && <span className='leave-err'>{errors.leaveType}</span>}
              </div>

              <div className='leave-field-row'>
                <div className='leave-field'>
                  <label>From Date <span className='req'>*</span></label>
                  <input type='date' name='fromDate' value={form.fromDate} onChange={handleInput} />
                  {errors.fromDate && <span className='leave-err'>{errors.fromDate}</span>}
                </div>
                <div className='leave-field'>
                  <label>To Date <span className='req'>*</span></label>
                  <input type='date' name='toDate' value={form.toDate} onChange={handleInput} />
                  {errors.toDate && <span className='leave-err'>{errors.toDate}</span>}
                </div>
              </div>

              <div className='leave-field'>
                <label>Reason <span className='req'>*</span></label>
                <textarea
                  name='reason'
                  value={form.reason}
                  onChange={handleInput}
                  placeholder='Enter reason for leave...'
                  rows={4}
                />
                {errors.reason && <span className='leave-err'>{errors.reason}</span>}
              </div>

              <div className='leave-modal-footer'>
                <button type='button' className='leave-cancel-btn' onClick={closeForm}>Cancel</button>
                <button type='submit' className='leave-submit-btn' disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Request'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  )
}
