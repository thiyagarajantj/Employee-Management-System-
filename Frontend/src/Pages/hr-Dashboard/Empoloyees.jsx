import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Empoloyees.css'
import { useNavigate } from 'react-router-dom'

export const Empoloyees = () => {

  const [UsersData, setUsersData] = useState([]);
  const [FilteredUsers, setFilteredUsers] = useState([]);

  const nav = useNavigate();

  const handledata = async () => {
    try {
      const Users = await axios.get("http://localhost:3000/users");
      setUsersData(Users.data);
      setFilteredUsers(Users.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    handledata()
  }, [])

  const handleSearch = (event) => {
    const inputdata = event.target.value.toLowerCase();

    if (inputdata === "") {
      setFilteredUsers(UsersData);
      return;
    }

    const find = UsersData.filter((val) =>
      val.firstName.toLowerCase().includes(inputdata)
    );

    setFilteredUsers(find);
  }

  return (
    <div>
      <div className="emp-container">

        <div className='serach-div'>
          <input
            type="search"
            placeholder='Search employee name'
            className='serach-empolyees'
            onInput={handleSearch}
          />
        </div>

        <hr />

        <div>
          <table className='tablee'>

            <thead className='theadd'>
              <tr>
                <th className='f-th'>Employee Name</th>
                <th>Employee ID</th>
                <th className='th-th'>Department</th>
                <th className='fr-th'>DOB</th>
                <th className='fi-th'>Profile</th>
              </tr>
            </thead>

            <tbody className='tbodyy'>
              {
                FilteredUsers.map((val) => (
                  <tr key={val._id}>

                    <td className='emp-section1'>
                      <img src={val.image} className='emp-img' alt='' />

                      <div>
                        <p>{val.firstName}</p>

                        <div className='emp-section-1-2'>
                          <p>{val.designation}</p>
                          <p>|</p>
                          <p>{val.employeeType}</p>
                        </div>
                      </div>

                    </td>

                    <td>{val.employeeId}</td>
                    <td className='emp-depart'>{val.department}</td>
                    <td className='d-dob'>{val.dob}</td>

                    <td
                      onClick={() => nav('/u-profile', { state: [val] })}
                      className='vd'
                    >
                      <p>View Details</p>
                    </td>

                  </tr>
                ))
              }
            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}