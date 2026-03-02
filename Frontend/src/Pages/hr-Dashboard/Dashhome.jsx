import React from 'react'
import newproject from '..//..//assets/newproject.jpeg'
import newemployee from '..//..//assets/newmember.jpeg'
import '../hr-Dashboard/Dashhome.css'
import { useNavigate } from 'react-router-dom'

export const Dashhome = () => {
    var nav = useNavigate();

  return (
    <div>
        <div className="dash-home-container">
            <div className='dash-home-section1'>
                <div className='dash-home-card1'>
                    <img src={newproject} alt="" className='newproject-img'/>
                    <p>Add Project</p>
                </div>
                <div className='dash-home-card2' >
                    <img src={newemployee} alt="" className='newemployee-img'/>
                    <p onClick={()=>nav('/newregis')}>Add Employee</p>
                </div>
            </div>
            <div className='dash-home-section2'></div>
        </div>
    </div>
  )
}
