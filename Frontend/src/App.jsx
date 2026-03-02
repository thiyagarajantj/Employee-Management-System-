// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import { Dashboard } from './Pages/hr-Dashboard/Dashboard'

import { Login } from './Pages/Login'
import { MainRouter } from './Pages/Routers'


function App() {


  return (
    <>
  {/* <h2>Hai</h2> */}
  {/* <Login/> */}
  {/* <Dashboard/> */}
  <BrowserRouter>
    <MainRouter/>
  </BrowserRouter>
    </>
  )
}

export default App
