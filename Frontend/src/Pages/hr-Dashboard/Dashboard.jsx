import React, { useState } from "react";
import "../hr-Dashboard/Dashboard.css";

import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupsIcon from "@mui/icons-material/Groups";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import AssignmentIcon from "@mui/icons-material/Assignment";
import UnpublishedIcon from "@mui/icons-material/Unpublished";
import LoginIcon from "@mui/icons-material/Login";
import MenuIcon from "@mui/icons-material/Menu";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { useNavigate, Outlet } from "react-router-dom";

export const Dashboard = () => {

  const nav = useNavigate('/dash-h');

  const [menu,setMenu] = useState(false);
  const [logoutpopup,setLogoutpopup] = useState(false);

  const handleNav = (path)=>{
    nav(path);
    setMenu(false);
  }

  const handleLogout = ()=>{
    setLogoutpopup(!logoutpopup);
    setMenu(false);
  }

  return (

    <div className="dash-container">

      {/* NAVBAR */}

      <div className="dash-nav">

        <div className="mobile-menu">

          <MenuIcon
          className="menu-icon"
          onClick={()=>setMenu(!menu)}
          />

        </div>

        <div className="date-time">
          <p>Date</p>
          <p>Time</p>
        </div>

        <div className="profile">
          <p>image</p>
          <p>name</p>
        </div>

      </div>


      <div className="dash-subcontainer">

        {/* SIDEBAR */}

        <div className={menu ? "sidebar active" : "sidebar"}>

          <div className="dash-buttons">

            <button onClick={()=>handleNav("/dash-h")}>
              <DashboardIcon/> Dashboard
            </button>

            <button onClick={()=>handleNav("/employees")}>
              <GroupsIcon/> Employees
            </button>

            <button onClick={()=>handleNav("/department")}>
              <CorporateFareIcon/> Departments
            </button>

            <button onClick={()=>handleNav("/project")}>
              <AssignmentIcon/> Projects
            </button>

            <button onClick={()=>handleNav("/leave-req")}>
              <UnpublishedIcon/> Leaves
            </button>

            <button onClick={()=>handleNav("/attendance")}>
              <AccessTimeIcon/> Attendance
            </button>

            <button onClick={()=>handleNav("/notifications")}>
              <NotificationsIcon/> Notifications
            </button>

          </div>


          <button className="logout-btn" onClick={handleLogout}>
            <LoginIcon/> Logout
          </button>

        </div>


        {/* PAGE */}

        <div className="dashboard-sections">

          <Outlet/>

          <div className={logoutpopup ? "logout-container" : "logout-container-none"}>

            <div className="logout-box">

              <p>Are you Confirm?</p>

              <button onClick={()=>nav("/")}>Logout</button>

              <button onClick={()=>setLogoutpopup(false)}>Cancel</button>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}