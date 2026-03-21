import React, { useRef, useState } from "react";
import { FaPen } from "react-icons/fa";
import "./AddEmployee.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export const AddEmployee = () => {

    const [image, setImage] = useState(null);        // preview (base64)
    const [imageFile, setImageFile] = useState(null); // actual File object
    const [secondform, setsecondform] = useState(false);
    const fileInputRef = useRef();
    const [changecolor, setchangecolor] = useState(false)

    const [selectedCountry, setSelectedCountry] = useState("India");
    const [selectedState, setSelectedState] = useState("");

    const nav = useNavigate()

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        dob: "",
        bloodGroup: "",
        country: "India",
        state: "",
        employeeType: "",
        joiningDate: "",
        employeeId: "",
        designation: "",
        department: "",
        team: "",
        experience: "",
        university: "",
        qualification: "",
        grade: "",
        startDate: "",
        endDate: ""
    });

    const countryData = {
        India: { code: "+91", states: ["Tamil Nadu", "Kerala", "Karnataka"] },
        "United States": { code: "+1", states: ["California", "Texas", "Florida"] },
        UAE: { code: "+971", states: ["Dubai", "Abu Dhabi", "Sharjah"] }
    };

    const formatData = (date) => {
        if (!date) return "";
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = String(d.getFullYear());
        return `${day}-${month}-${year}`
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCountryChange = (e) => {
        const value = e.target.value;
        setSelectedCountry(value);
        setSelectedState("");
        setFormData(prev => ({
            ...prev,
            country: value,
            state: ""
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        // local preview only
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => setImage(reader.result);
    };

    const handleEditClick = () => {
        fileInputRef.current.click();
    };

    const handleBack = (e) => {
        e.preventDefault();
        setsecondform(false);
        setchangecolor(false)
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        if (!imageFile) {
            alert("Please upload profile image");
            return;
        }

        if (!secondform) {
            setsecondform(true);
            setchangecolor(true);
        } else {
            try {
                // 1. Upload image file — get back a permanent URL
                const formPayload = new FormData();
                formPayload.append('image', imageFile);
                const uploadRes = await axios.post('http://localhost:3000/upload-image', formPayload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                const imageUrl = uploadRes.data.imageUrl;

                // 2. Save employee with the stored image URL
                const finalData = {
                    ...formData,
                    dob: formatData(formData.dob),
                    joiningDate: formatData(formData.joiningDate),
                    startDate: formatData(formData.startDate),
                    image: imageUrl
                };

                await axios.post('http://localhost:3000/newUsers', finalData);
                alert('Employee Saved Successfully ✅');
                setsecondform(false);
                setchangecolor(false);
                setImage(null);
                setImageFile(null);
            } catch (err) {
                console.log(err);
                alert('Failed to save employee. Please try again.');
            }
        }
    };

    return (
        <div className='addemployee-container'>

            <div className='addemployee-nav'>
                <p className="back-1" onClick={() => nav(-1)}><ArrowBackIcon className="back-icon-1" /></p>
                <p>Add New Profile</p>

                <div className='addemployee-page-section'>
                    <div><p>01</p>
                        <p className={!changecolor ? 'bottom-line1' : 'bottom-line1-1'}></p>
                    </div>
                    <div className="pageline-center"></div>
                    <div>
                        <p>02</p>
                        <p className={!changecolor ? 'bottom-line1-1' : 'bottom-line1'}></p>
                    </div>
                </div>
            </div>

            <hr className='emphr' />

            <form onSubmit={handlesubmit} autoComplete="off">

                <div className="form-cont">
                    <div className="p-container">
                        <div className="image-wrapper">
                            {image ? (
                                <img src={image} alt="profile" className="profile-img" />
                            ) : (
                                <div className="placeholder">Upload Image</div>
                            )}

                            <div className="edit-icon" onClick={handleEditClick}>
                                <FaPen />
                            </div>

                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                hidden
                            />
                        </div>
                    </div>

                    {!secondform ? (

                        <div className='from-sections' key="step1">

                            <div className='from-section1'>
                                <div>
                                    <label>First Name</label><br />
                                    <input type="text" name="firstName" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label>Last Name</label><br />
                                    <input type="text" name="lastName" onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="from-section2">
                                <div>
                                    <label>Email</label><br />
                                    <input type="email" name="email" onChange={handleChange} required />
                                </div>

                                <div>
                                    <label>Mobile Number</label><br />
                                    <div style={{ display: "flex", gap: "5px" }}>
                                        <input
                                            type="text"
                                            value={countryData[selectedCountry].code}
                                            readOnly
                                            style={{ width: "60px", outline: "none" }}
                                        />
                                        <input type="number" name="mobile" onChange={handleChange} required style={{ flex: 1 }} />
                                    </div>
                                </div>
                            </div>

                            <div className="from-section2-1">
                                <div>
                                    <label>Date Of Birth </label><br />
                                    <input type="date" name="dob" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label>Blood Group</label><br />
                                    <input type="text" name="bloodGroup" onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="from-section3">
                                <div>
                                    <label>Country</label><br />
                                    <select value={selectedCountry} onChange={handleCountryChange}>
                                        {Object.keys(countryData).map((country) => (
                                            <option key={country} value={country}>{country}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label>State</label><br />
                                    <select
                                        value={selectedState}
                                        name="state"
                                        onChange={(e) => {
                                            setSelectedState(e.target.value);
                                            handleChange(e);
                                        }}
                                    >
                                        <option value="">Select State</option>
                                        {countryData[selectedCountry].states.map((state) => (
                                            <option key={state}>{state}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="from-section4">
                                <div>
                                    <label>Employee Type</label><br />
                                    <input type="text" name="employeeType" onChange={handleChange} required />
                                </div>
                                <div className="from-section-4-1">
                                    <div>
                                        <label>Joining Date</label><br />
                                        <input type="date" name="joiningDate" onChange={handleChange} required />
                                    </div>
                                    <div>
                                        <label>Employee ID</label><br />
                                        <input type="text" name="employeeId" onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>

                            <div className="form-btn1">
                                <button type="submit">Next</button>
                            </div>

                        </div>

                    ) : (

                        <div className='from-sections' key="step2">

                            <div className='from-section1'>
                                <div>
                                    <label>Designation</label><br />
                                    <input type="text" name="designation" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label>Department</label><br />
                                    <input type="text" name="department" onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="from-section2">
                                <div>
                                    <label>Team</label><br />
                                    <input type="text" name="team" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label>Experience</label><br />
                                    <input type="text" name="experience" onChange={handleChange} required />
                                </div>
                            </div>

                            <p className="from-text">Qualification</p>

                            <div className="from-section3-1">
                                <div>
                                    <label>University / College</label><br />
                                    <input type="text" name="university" onChange={handleChange} required />
                                </div>
                                <div>
                                    <label>Highest Qualification</label><br />
                                    <input type="text" name="qualification" onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="from-section4">
                                <div>
                                    <label>Grade</label><br />
                                    <input type="text" name="grade" onChange={handleChange} required />
                                </div>
                                <div className="from-section-4-1">
                                    <div>
                                        <label>Start Date</label><br />
                                        <input type="date" name="startDate" onChange={handleChange} required />
                                    </div>
                                    <div>
                                        <label>End Date</label><br />
                                        <input type="date" name="endDate" onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>

                            <div className="form-btn1">
                                <button type="button" onClick={handleBack}>Back</button>
                                <button type="submit">Save</button>
                            </div>

                        </div>

                    )}
                </div>

            </form>

        </div>
    );
};