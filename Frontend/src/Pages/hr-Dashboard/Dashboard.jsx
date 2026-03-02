import React from 'react'
import '..//hr-Dashboard/Dashboard.css'
import { Dashhome } from './Dashhome'
import { AddEmployee } from './AddEmployee'
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupsIcon from '@mui/icons-material/Groups';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import AssignmentIcon from '@mui/icons-material/Assignment';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import LoginIcon from '@mui/icons-material/Login';
import { Outlet } from 'react-router-dom';

export const Dashboard = () => {
    return (
        <div className='dash-container'>
            <div className='dash-nav'>
                <div>
                    <p>Date</p>
                    <p>Time </p>
                    
                </div>
                <div>
                    <p>image</p>
                    <p>name</p>
                </div>
            </div>
            <div className='dash-subcontainer'>
                <div className='dash-cont-buttons'>
                    <div className='dash-buttons'>
                        <button> <DashboardIcon/> Dashboard</button>
                        <button> <GroupsIcon/> Employees</button>
                        <button><CorporateFareIcon/> Departments</button>
                        <button><AssignmentIcon/> Projects</button>
                        <button><UnpublishedIcon/> Leaves</button>
                    </div>
                    <div>
                        <button className='logout'><LoginIcon/> Logout</button>
                    </div>
                </div>
                <div className='dashboard-sections'>
                    {/* <Dashhome/> */}
                    {/* <AddEmployee/> */}
                    <Outlet/>
                    
                </div>
            </div>
        </div>
    )
}
