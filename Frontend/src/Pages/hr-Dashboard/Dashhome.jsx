import React from 'react'
import newproject from '..//..//assets/newproject.jpeg'
import newemployee from '..//..//assets/newmember.jpeg'
import '../hr-Dashboard/Dashhome.css'

export const Dashhome = () => {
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
                    <p>Add Employee</p>
                </div>
            </div>
            <div className='dash-home-section2'></div>
        </div>
    </div>
  )
}
