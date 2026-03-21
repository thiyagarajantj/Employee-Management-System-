import React, { useEffect, useState } from "react";
import axios from "axios";
import "./projectem.css";

export const Projectem = () => {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [message, setMessage] = useState("");

  // get logged user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // fetch projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:3000/employees");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // update status
  const handleStatusChange = async (project, status) => {
    try {
      const id = project.id || project._id;
      await axios.put(`http://localhost:3000/employees/${id}`, { ...project, status });

      // post notification to HR
      await axios.post('http://localhost:3000/notifications', {
        employeeId: project.employeeId,
        projectName: project.projectName,
        status,
        message: `Employee ${project.employeeId} changed "${project.projectName}" status to "${status}"`
      });

      setProjects(prev => prev.map(p => (p.id || p._id) === id ? { ...p, status } : p));
      setMessage('✔ Status Updated Successfully');
      setActiveProject(null);
      setTimeout(() => setMessage(''), 2000);
    } catch (err) { console.log(err); }
  };

  // filter projects
  const employeeProjects = projects.filter(
    (p) => String(p.employeeId) === String(user?.employeeId)
  );

  return (
    <div className="project-container">
      {/* <h2>Employee Project Dashboard</h2> */}

    

      {/* Success Toast */}

      {message && <div className="success-toast">{message}</div>}

      <table className="project-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Project</th>
            <th>Description</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {employeeProjects.map((p) => (
            <tr key={p.id || p._id}>
              <td>{p.employeeId}</td>
              <td>{p.projectName}</td>
              <td>{p.description}</td>
              <td>{p.startDate}</td>
              <td>{p.endDate}</td>
              <td>
                <span
                  className={`status ${p.status
                    ?.replace(" ", "")
                    .toLowerCase()}`}
                >
                  {p.status}
                </span>
              </td>

              <td>
                <button
                  className="update-btn"
                  onClick={() => setActiveProject(p)}
                >
                  Update Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Popup */}

      {activeProject && (
        <div className="overlay">
          <div className="status-card animate-card">
            <h4>Update Status</h4>

            <button
              className="process-btn"
              onClick={() =>
                handleStatusChange(activeProject, "In Process")
              }
            >
              In Process
            </button>

            <button
              className="complete-btn"
              onClick={() =>
                handleStatusChange(activeProject, "Complete")
              }
            >
              Complete
            </button>

            <button
              className="close-btn"
              onClick={() => setActiveProject(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};  