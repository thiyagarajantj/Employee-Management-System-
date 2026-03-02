import React, { useState } from 'react'
import emps from '..//assets/emps.png'
import logo from '..//assets/tjlogo.jpeg'

import loginimg from '..//assets/lg2.png'

import "../Pages/Login.css"
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  var nav = useNavigate();
  const [loginpage,setloginpage] = useState(false)
  const [loginDetails,setDetails] = useState({
    email:"",
    password:""
  })

  var handlelogin =()=>{
    setloginpage(true)
  }

  var handlesubmit = (e)=>{
    e.preventDefault();
    nav('/Dashboard')
  }

  return (
    <div className="login-cntainer">
      <div className='login-nav'>
        <div >
          <img src={logo} alt="" className='logo' />
        </div>
        <div>
          <button className='nav-btn' onClick={handlelogin} style={{display: !loginpage ? 'flex' :'none'}}>Sign In</button>
        </div>
      </div>
      <hr />
      {
        !loginpage ? (
          <>
          <img src={emps} alt="" className='wel' />
      <div className='homeparas'>
        <p className='home-para1'>Employee <br />Management <br />System</p>
        <p className='home-para2'>EMS is a modern digital platform that simplifies workforce management within an organization. It centralizes employee data, project assignments, and daily operations in one secure system. By automating routine HR tasks and improving team coordination, EMS enhances productivity, ensures transparency, and supports smarter organizational decision-making.</p>
        <button className='home-btn' onClick={handlelogin}>Get Started</button>
      </div>
          </>
        ) :
        (
          <>
          <img src={loginimg} alt="" className='wel'/>
          <form action="" className='login-form' onSubmit={handlesubmit}>
            <p className='lg-para1'>Sign In</p>
            <p className='line'></p>
            <input type="email" placeholder='Enter Your Email'className='log-input'/>
            <input type="password" placeholder='Enter Your Password' className='log-input'/>
            <button className='log-btn'>Submit</button>
          </form>
          </>
        )
      }
    </div>
  )
}
