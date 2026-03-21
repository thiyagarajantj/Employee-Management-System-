import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Uniqueprofile.css';
import axios from 'axios';
import { FaPen } from 'react-icons/fa';

export const Unqiueprofile = () => {

    const location = useLocation();
    const initialData = Array.isArray(location.state) ? location.state[0] : location.state;

    // live employee data — updates after edit
    const [employee, setEmployee] = useState(initialData);
    const [projectdatas, setProjectdatas] = useState([]);

    // edit modal state
    const [showEdit, setShowEdit] = useState(false);
    const [formData, setFormData] = useState({});
    const [previewImage, setPreviewImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const fileRef = useRef();

    const handleproject = async () => {
        try {
            const res = await axios.get('http://localhost:3000/employees');
            setProjectdatas(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => { handleproject(); }, []);

    // open modal — pre-fill all fields from current employee data
    const openEdit = () => {
        setFormData({ ...employee });
        setPreviewImage(employee.image || null);
        setImageFile(null);
        setShowEdit(true);
    };

    const closeEdit = () => setShowEdit(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => setPreviewImage(reader.result);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            let imageUrl = formData.image;

            // upload new image if changed
            if (imageFile) {
                const payload = new FormData();
                payload.append('image', imageFile);
                const uploadRes = await axios.post('http://localhost:3000/upload-image', payload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                imageUrl = uploadRes.data.imageUrl;
            }

            const updatedData = { ...formData, image: imageUrl };

            const res = await axios.put(`http://localhost:3000/emp/${employee._id}`, updatedData);

            // reflect changes in UI immediately
            setEmployee(res.data);
            setShowEdit(false);
        } catch (err) {
            console.log(err);
            alert('Update failed. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const fields = [
        { label: 'First Name',       name: 'firstName' },
        { label: 'Last Name',        name: 'lastName' },
        { label: 'Email',            name: 'email',      type: 'email' },
        { label: 'Mobile',           name: 'mobile' },
        { label: 'Date of Birth',    name: 'dob' },
        { label: 'Blood Group',      name: 'bloodGroup' },
        { label: 'Country',          name: 'country' },
        { label: 'State',            name: 'state' },
        { label: 'Employee Type',    name: 'employeeType' },
        { label: 'Joining Date',     name: 'joiningDate' },
        { label: 'Employee ID',      name: 'employeeId' },
        { label: 'Designation',      name: 'designation' },
        { label: 'Department',       name: 'department' },
        { label: 'Team',             name: 'team' },
        { label: 'Experience',       name: 'experience' },
        { label: 'University',       name: 'university' },
        { label: 'Qualification',    name: 'qualification' },
        { label: 'Grade',            name: 'grade' },
    ];

    return (
        <div className='U-profile-container'>

            <div className="U-profile-card-container">

                {/* CARD 1 — profile details */}
                <div className='U-profile-card1'>

                    <div className='U-profile-card1-profile'>
                        <div className='U-profile-card1-profile-details'>
                            <div className="U-profile-card1-profile-details-name1">
                                <div className='U-p-name-1-1'><p>{employee.firstName} {employee.lastName}</p></div>
                                <div className='U-p-name-1-2'>
                                    <p>{employee.designation}</p>
                                    <p className='l'>|</p>
                                    <p>{employee.employeeType}</p>
                                </div>
                            </div>
                            <div className='u-p-descr'>
                                {employee.experience === 'Fresher'
                                    ? <p>{`${employee.designation} in ${employee.department} — Fresher`}</p>
                                    : <p>{`${employee.designation} in ${employee.department} — ${employee.experience} experience`}</p>
                                }
                            </div>
                        </div>
                        <div className='U-profile-card1-profile-img'>
                            <img src={employee.image} alt="" className='U-profile-card1-profile-image' />
                        </div>
                    </div>

                    <div className='U-profile-card1-details'>
                        <div>
                            <div><p className='u-p-p1'>Email</p><span>{employee.email}</span></div>
                            <div><p className='u-p-p1'>Mobile</p><p>{employee.mobile}</p></div>
                            <div><p className='u-p-p1'>DOB</p><p>{employee.dob}</p></div>
                            <div><p className='u-p-p1'>Country</p><p>{employee.country}</p></div>
                            <div><p className='u-p-p1'>State</p><p>{employee.state}</p></div>
                            <div><p className='u-p-p1'>Qualification</p><p>{employee.qualification}</p></div>
                            <div><p className='u-p-p1'>University</p><p>{employee.university}</p></div>
                            <div><p className='u-p-p1'>Employee Type</p><p>{employee.employeeType}</p></div>
                            <div><p className='u-p-p1'>Joining Date</p><p>{employee.joiningDate}</p></div>
                            <div><p className='u-p-p1'>Employee ID</p><p>{employee.employeeId}</p></div>
                            <div><p className='u-p-p1'>Designation</p><p>{employee.designation}</p></div>
                            <div><p className='u-p-p1'>Department</p><p>{employee.department}</p></div>
                            <div><p className='u-p-p1'>Team</p><p>{employee.team}</p></div>
                            <div><p className='u-p-p1'>Experience</p><p>{employee.experience}</p></div>
                            <div><p className='u-p-p1'>Blood Group</p><p>{employee.bloodGroup}</p></div>
                            <div className='b-d'>
                                <button className='Edit-profile' onClick={openEdit}>Edit Profile</button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* CARD 2 — projects */}
                <div className='U-profile-card2'>
                    {projectdatas
                        .filter(proj => proj.employeeId === employee.employeeId)
                        .map((proj, i) => (
                            <div key={i} className='project-box'>
                                <p>{proj.projectName}</p>
                                <p>{proj.startDate}</p>
                                <p>{proj.endDate}</p>
                                <p>{proj.status}</p>
                            </div>
                        ))
                    }
                </div>

            </div>

            {/* EDIT MODAL */}
            {showEdit && (
                <div className='edit-modal-overlay' onClick={closeEdit}>
                    <div className='edit-modal' onClick={e => e.stopPropagation()}>

                        <div className='edit-modal-header'>
                            <h3>Edit Profile</h3>
                            <button className='edit-modal-close' onClick={closeEdit}>✕</button>
                        </div>

                        <form onSubmit={handleUpdate} className='edit-modal-form'>

                            {/* IMAGE */}
                            <div className='edit-img-section'>
                                <div className='edit-img-wrapper'>
                                    {previewImage
                                        ? <img src={previewImage} alt="preview" className='edit-preview-img' />
                                        : <div className='edit-img-placeholder'>No Image</div>
                                    }
                                    <div className='edit-img-icon' onClick={() => fileRef.current.click()}>
                                        <FaPen size={12} />
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        ref={fileRef}
                                        onChange={handleImageChange}
                                        hidden
                                    />
                                </div>
                            </div>

                            {/* FIELDS GRID */}
                            <div className='edit-fields-grid'>
                                {fields.map(f => (
                                    <div className='edit-field' key={f.name}>
                                        <label>{f.label}</label>
                                        <input
                                            type={f.type || 'text'}
                                            name={f.name}
                                            value={formData[f.name] || ''}
                                            onChange={handleChange}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className='edit-modal-footer'>
                                <button type='button' className='edit-cancel-btn' onClick={closeEdit}>Cancel</button>
                                <button type='submit' className='edit-save-btn' disabled={saving}>
                                    {saving ? 'Saving...' : 'Update'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
};
