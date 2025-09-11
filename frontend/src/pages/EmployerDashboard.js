import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const EmployerDashboard = () => {
  const [jobPosts, setJobPosts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    location: "",
    companyName: "",
  });

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API_BASE}/JobPost`);
      setJobPosts(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  // Fetch applications
  const fetchApplications = async () => {
    try {
      const res = await axios.get(`${API_BASE}/JobApplications`);
      setApplications(res.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  // Handle job form change
  const handleChange = (e) => {
    setJobForm({ ...jobForm, [e.target.name]: e.target.value });
  };

  // Post job
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/JobPost`, jobForm);
      alert("Job posted successfully!");
      fetchJobs();
      setJobForm({ title: "", description: "", location: "", companyName: "" });
    } catch (err) {
      console.error("Error posting job:", err);
    }
  };

  // ✅ Update application status
  const updateStatus = async (id, status) => {
    try {
      const response = await axios.put(
        `${API_BASE}/JobApplications/${id}`, // send id in URL
        { status: status }                   // only send fields to update
      );

      console.log("Update Response:", response.data);

      // Update local state so UI reflects new status
      setApplications((prevApps) =>
        prevApps.map((app) =>
          app.id === id ? { ...app, status } : app
        )
      );
    } catch (error) {
      console.error(
        "Error updating status:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Employer Dashboard</h1>

      {/* Job Post Form */}
      <div style={styles.card}>
        <h2>Post a Job</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={jobForm.title}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <textarea
            name="description"
            placeholder="Job Description"
            value={jobForm.description}
            onChange={handleChange}
            style={styles.textarea}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={jobForm.location}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={jobForm.companyName}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Post Job
          </button>
        </form>
      </div>

      {/* Applications Table */}
      <div style={styles.card}>
        <h2>Applications</h2>
        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Applicant Name</th>
                  <th>Age</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>{app.id}</td>
                    <td>{app.name}</td>
                    <td>{app.age}</td>
                    <td>
                      <a
                        href={app.resumeLink}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.link}
                      >
                        View Resume
                      </a>
                    </td>
                    <td>
                      <span
                        style={{
                          ...styles.badge,
                          backgroundColor:
                            app.status === "Accepted"
                              ? "#4CAF50"
                              : app.status === "Rejected"
                              ? "#F44336"
                              : "#999",
                        }}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <button
                        style={{ ...styles.button, backgroundColor: "#4CAF50" }}
                        onClick={() => updateStatus(app.id, "Accepted")}
                      >
                        Accept
                      </button>
                      <button
                        style={{ ...styles.button, backgroundColor: "#F44336" }}
                        onClick={() => updateStatus(app.id, "Rejected")}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// Internal CSS
const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "30px",
    overflowX: "auto",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    minHeight: "80px",
  },
  button: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    margin: "0 5px",
  },
  table: {
    width: "100%",
    border: "1px solid #111111ff",
    marginTop: "10px",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
  },
  badge: {
    padding: "5px 10px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "12px",
  },
  "table th, table td": {
    border: "1px solid #040404ff",
    padding: "10px",
    textAlign: "center",
  },
};

export default EmployerDashboard;
