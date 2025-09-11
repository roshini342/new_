import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/JobApplications";

const MyApplication = () => {
  const [applications, setApplications] = useState([]);
  const [editingApp, setEditingApp] = useState(null);
  const userId = localStorage.getItem("userId") || "jobseeker123"; // fallback

  const fetchApplications = async () => {
    try {
      const res = await axios.get(`${API_BASE}/user/${userId}`);
      setApplications(res.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [userId]);

  const handleEdit = (app) => {
    setEditingApp({
      ...app,
      name: app.name || "",
      age: app.age ?? "",
      resumeLink: app.resumeLink || "",
      phoneNumber: app.phoneNumber || "",
      location: app.location || "",
      expectedSalary: app.expectedSalary ?? "",
      experienceYears: app.experienceYears ?? "",
      status: app.status || "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingApp({ ...editingApp, [name]: value });
  };

  const handleSave = async (id) => {
    try {
      const cleanData = {
        name: editingApp.name || null,
        age: editingApp.age ? Number(editingApp.age) : null,
        resumeLink: editingApp.resumeLink || null,
        phoneNumber: editingApp.phoneNumber || null,
        location: editingApp.location || null,
        expectedSalary: editingApp.expectedSalary
          ? Number(editingApp.expectedSalary)
          : null,
        experienceYears: editingApp.experienceYears
          ? Number(editingApp.experienceYears)
          : null,
        status: editingApp.status || null,
      };

      await axios.put(`${API_BASE}/${id}`, cleanData);

      alert("Application updated successfully!");
      setEditingApp(null);
      fetchApplications();
    } catch (err) {
      console.error("Error updating application:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        setApplications(applications.filter((app) => app.id !== id));
      } catch (err) {
        console.error("Error deleting application:", err);
      }
    }
  };

  // ✅ Internal CSS
  const styles = {
    container: { padding: "20px", fontFamily: "Arial, sans-serif" },
    card: {
      position: "relative", // important for badge positioning
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
      marginBottom: "20px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
    acceptedBadge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      background: "#28a745",
      color: "#fff",
      padding: "6px 10px",
      borderRadius: "50%",
      fontWeight: "bold",
      fontSize: "16px",
    },
    label: { fontWeight: "bold", display: "inline-block", width: "150px" },
    input: {
      width: "calc(100% - 160px)",
      padding: "8px",
      margin: "5px 0",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    row: { marginBottom: "10px" },
    button: {
      marginRight: "10px",
      padding: "8px 16px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    editBtn: { background: "#007bff", color: "#fff" },
    deleteBtn: { background: "#dc3545", color: "#fff" },
    saveBtn: { background: "#28a745", color: "#fff" },
    cancelBtn: { background: "#6c757d", color: "#fff" },
  };

  return (
    <div style={styles.container}>
      <h2>My Applications</h2>

      {applications.map((app) => (
        <div key={app.id} style={styles.card}>
          {/* ✅ Show badge if accepted */}
          {app.status === "Accepted" && (
            <div style={styles.acceptedBadge}>✓</div>
          )}

          {editingApp && editingApp.id === app.id ? (
            <>
              {/* Editing form (unchanged) */}
              <div style={styles.row}>
                <label style={styles.label}>Name:</label>
                <input
                  name="name"
                  value={editingApp.name}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Age:</label>
                <input
                  name="age"
                  type="number"
                  value={editingApp.age}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Phone:</label>
                <input
                  name="phoneNumber"
                  value={editingApp.phoneNumber}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Location:</label>
                <input
                  name="location"
                  value={editingApp.location}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Resume Link:</label>
                <input
                  name="resumeLink"
                  value={editingApp.resumeLink}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Expected Salary:</label>
                <input
                  name="expectedSalary"
                  type="number"
                  value={editingApp.expectedSalary}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Experience Years:</label>
                <input
                  name="experienceYears"
                  type="number"
                  value={editingApp.experienceYears}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Status:</label>
                <input
                  name="status"
                  value={editingApp.status}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>

              <button
                style={{ ...styles.button, ...styles.saveBtn }}
                onClick={() => handleSave(app.id)}
              >
                Save
              </button>
              <button
                style={{ ...styles.button, ...styles.cancelBtn }}
                onClick={() => setEditingApp(null)}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              {/* Normal view */}
              <p>
                <b>Name:</b> {app.name}
              </p>
              <p>
                <b>Age:</b> {app.age}
              </p>
              <p>
                <b>Phone:</b> {app.phoneNumber}
              </p>
              <p>
                <b>Location:</b> {app.location}
              </p>
              <p>
                <b>Resume:</b> {app.resumeLink}
              </p>
              <p>
                <b>Expected Salary:</b> {app.expectedSalary}
              </p>
              <p>
                <b>Experience:</b> {app.experienceYears}
              </p>
              <p>
                <b>Status:</b> {app.status}
              </p>
              <p>
                <b>Applied On:</b>{" "}
                {new Date(app.appliedOn).toLocaleDateString()}
              </p>

              <button
                style={{ ...styles.button, ...styles.editBtn }}
                onClick={() => handleEdit(app)}
              >
                Edit
              </button>
              <button
                style={{ ...styles.button, ...styles.deleteBtn }}
                onClick={() => handleDelete(app.id)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyApplication;
