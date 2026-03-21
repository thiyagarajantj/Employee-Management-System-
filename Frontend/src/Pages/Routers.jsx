import React from 'react'
import  { Routes,Route }  from "react-router-dom"
import { Login } from './Login'
import { Dashboard } from './hr-Dashboard/Dashboard'
import { Dashhome } from './hr-Dashboard/Dashhome'
import { AddEmployee } from './hr-Dashboard/AddEmployee'
import { Empoloyees } from './hr-Dashboard/Empoloyees'
import { Unqiueprofile } from './hr-Dashboard/Unqiueprofile'
import { Department } from './hr-Dashboard/Department'
import { EDashboard } from './Employee-Dashboard/Edashboard'
import { Projectform } from './hr-Dashboard/projectform'
import { DashhomeEm } from './Employee-Dashboard/DashhomeEm'
import { Projectem } from './Employee-Dashboard/Projectem'
import { EmployeeLeave } from './Employee-Dashboard/Leaveem'
import { LeaveAdmin } from './hr-Dashboard/LeaveAdmin'
import { Project } from './hr-Dashboard/project'
import { Attendance } from './hr-Dashboard/Attendance'
import { Notification } from './hr-Dashboard/Notification'

export const MainRouter = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/Dashboard' element={<Dashboard/>}/>
            <Route path='/dash' element={<EDashboard/>}/>
            <Route element={<Dashboard/>}>
                <Route path='/dash-h' element={<Dashhome/>}/>
                <Route path='/newregis' element={<AddEmployee/>}/>
                <Route path='/employees' element={<Empoloyees/>}/>
                <Route path='/u-profile' element={<Unqiueprofile/>}/>
                <Route  path='/department' element={<Department/>}/>
                <Route path='/new-project' element={<Projectform/>}/>
                <Route path='/project' element={<Project/>}/>
                <Route path='/leave-req' element={<LeaveAdmin/>}/>
                <Route path='/attendance' element={<Attendance/>}/>
                <Route path='/notifications' element={<Notification/>}/>
            </Route>
            <Route element={<EDashboard/>}>
                <Route path=''/>
                <Route path='/e-dash' element={<DashhomeEm/>}/>
                <Route path='/e-project' element={<Projectem/>}/>
                <Route path='/e-leave' element={<EmployeeLeave/>}/>
            </Route>
        </Routes>

    </div>
 )
}
