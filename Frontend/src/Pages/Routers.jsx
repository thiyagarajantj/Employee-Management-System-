import React from 'react'
import  { Routes,Route }  from "react-router-dom"
import { Login } from './Login'
import { Dashboard } from './hr-Dashboard/Dashboard'
import { Dashhome } from './hr-Dashboard/Dashhome'
import { AddEmployee } from './hr-Dashboard/AddEmployee'

export const MainRouter = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/Dashboard' element={<Dashboard/>}/>
            <Route element={<Dashboard/>}>
                <Route path='/' element={<Dashhome/>}/>
                <Route path='/newregis' element={<AddEmployee/>}/>
            </Route>
        </Routes>

    </div>
 )
}
