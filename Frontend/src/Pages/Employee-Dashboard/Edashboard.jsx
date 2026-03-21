import React, { useState } from 'react'
import '..//hr-Dashboard//Dashboard.css'
import DashboardIcon from '@mui/icons-material/Dashboard';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import LoginIcon from '@mui/icons-material/Login';
import Person2Icon from '@mui/icons-material/Person2';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import MenuIcon from "@mui/icons-material/Menu";
import axios from 'axios';
import { useNavigate, Outlet } from 'react-router-dom';

export const EDashboard = () => {

    var nav = useNavigate()

    const stored = localStorage.getItem('user')
    const udetails = stored ? JSON.parse(stored) : null

    const [menu, setMenu] = useState(false);
    const [logoutpopup, setLogoutpopup] = useState(false);

    const handleNav = (path) => { nav(path); setMenu(false); }
    const handleLogout = () => { setLogoutpopup(!logoutpopup); setMenu(false); }

    const confirmLogout = async () => {
        try {
            const logoutTime = new Date().toISOString();
            if (udetails?.employeeId) {
                await axios.patch(`http://localhost:3000/attendance/logout/${udetails.employeeId}`, { logoutTime });
            }
        } catch (err) { console.log(err); }
        localStorage.removeItem('user');
        nav('/');
    }



    return (

        <div className='dash-container'>

            <div className='dash-nav'>

                
                    <div className="mobile-menu">

                        <MenuIcon
                            className="menu-icon"
                            onClick={() => setMenu(!menu)}
                        />

                    </div>
                

                <div>
                    <p>{udetails?.firstName}</p>
                </div>

            </div>


            <div className='dash-subcontainer'>

                <div className={menu ? "sidebar active" : "sidebar"}>

                    <div className='dash-buttons'>

                        <button onClick={() => handleNav('/e-dash', { state: { ud: udetails } })}>
                            <Person2Icon /> Profile
                        </button>



                        <button onClick={() => handleNav('/e-project', { state: { ud: udetails } })}>
                            <AccountTreeIcon /> Projects
                        </button>

                        <button onClick={() => handleNav('/e-leave', { state: { ud: udetails } })}>
                            <UnpublishedIcon /> Leaves
                        </button>

                    </div>

                    <div>

                        <button
                            className='logout-btn'
                            onClick={handleLogout}
                        >
                            <LoginIcon /> Logout
                        </button>

                    </div>

                </div>


                <div className='dashboard-sections'>

                    <Outlet />

                    <div className={logoutpopup ? `logout-container` : `logout-container-none`}>

                        <div className='logout-box'>

                            <p>Are you sure?</p>

                            <button onClick={confirmLogout}>Logout</button>

                            <button onClick={() => setLogoutpopup(false)}>Cancel</button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )
}