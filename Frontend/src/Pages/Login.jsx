import React, { useEffect, useState } from 'react'
import emps from '..//assets/emps.png'
import logo from '..//assets/tjlogo.jpeg'
import loginimg from '..//assets/lg2.png'
import mobileimg from '..//assets/login.jpeg'
import "../Pages/Login.css"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Login = () => {

  var nav = useNavigate();

  const loginTime = new Date().toISOString();
console.log("Login Time (DB Format):", loginTime);
console.log("Login Time (User View):", new Date(loginTime).toLocaleString());

  const [loginpage, setloginpage] = useState(false)

  const [loginDetails, setDetails] = useState({
    email: "",
    password: ""
  })

  const [Userdetails, setUserdetails] = useState([]);

  var handledata = async () => {
    var datas = await axios.get("http://localhost:3000/users");
    setUserdetails(datas.data);
  }

  var handlelogin = () => {
    setloginpage(true)
  }

  var handleinput = (e) => {
    var value = e.target.value;
    var name = e.target.name;

    setDetails((val) => ({ ...val, [name]: value }));
  }

  var handlesubmit = (e) => {
    e.preventDefault();

    var find = Userdetails.find((val) =>
      val.email === loginDetails.email &&
      val.employeeId === loginDetails.password
    )

    if (find) {
      if (find.designation === "Admin") {
        nav('/Dashboard')
      } else {
        const loginTime = new Date().toISOString();
        localStorage.setItem("user", JSON.stringify(find));
        // record attendance login
        axios.post("http://localhost:3000/attendance/login", {
          employeeId: find.employeeId,
          name: find.firstName,
          loginTime
        }).catch(err => console.log(err));
        nav('/dash')
      }
    } else {
      alert('Invalid email or password')
    }
  }

  useEffect(() => {
    handledata()
  }, [])

  return (
    <div className="login-cntainer">

      <div className='login-nav'>

        <div>
          <img src={logo} alt="" className='logo' />
        </div>

        <div>
          <button
            className='nav-btn'
            onClick={handlelogin}
            style={{ display: !loginpage ? 'flex' : 'none' }}
          >
            Sign In
          </button>
        </div>

      </div>

      <hr />

      {
        !loginpage ? (

          <>
            <img src={emps} alt="" className='wel' />
            <img src={mobileimg} alt="" className='mobile-img' />

            <div className='homeparas'>

              <p className='home-para1'>
                Employee <br />Management <br />System
              </p>

              <p className='home-para2'>
                EMS is a modern digital platform that simplifies workforce
                management within an organization.
              </p>

              <button className='home-btn' onClick={handlelogin}>
                Get Started
              </button>

            </div>
          </>

        ) : (

          <>
            <img src={loginimg} alt="" className='wel' />

            <form className='login-form' onSubmit={handlesubmit}>

              <p className='lg-para1'>Sign In</p>
              <p className='line'></p>

              <input
                type="email"
                placeholder='Enter Your Email'
                className='log-input'
                name='email'
                onChange={handleinput}
                required
              />

              <input
                type="text"
                placeholder='Enter Your ID'
                className='log-input'
                name='password'
                onChange={handleinput}
                required
              />

              <button className='log-btn'>Submit</button>

            </form>
          </>

        )
      }

    </div>
  )
}