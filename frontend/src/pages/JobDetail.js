import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const API_BASE = "http://localhost:5000/api";

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phoneNumber: "",
    resumeLink: "",
    location: "",
    expectedSalary: "",
    experience: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`${API_BASE}/JobPost/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error("Error fetching job details:", err);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApply = async (e) => {
    e.preventDefault();
    setMessage("");

    const applicantId = localStorage.getItem("userId");
    if (!applicantId) {
      setMessage("❌ You must be logged in as a JobSeeker to apply.");
      return;
    }

    try {
      const payload = {
        jobPostId: parseInt(id),
        applicantId: applicantId, // ✅ always required
        name: formData.name,
        age: parseInt(formData.age),
        resumeLink: formData.resumeLink,
        phoneNumber: formData.phoneNumber,
        location: formData.location,
        expectedSalary: parseFloat(formData.expectedSalary),
        experienceYears: parseInt(formData.experience),
      };

      console.log("Submitting application:", payload);

      await axios.post(`${API_BASE}/JobApplications/apply`, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setMessage("✅ Application submitted successfully!");
    } catch (err) {
      console.error("Error submitting application:", err.response?.data || err.message);
      setMessage("❌ Failed to apply. Please try again.");
    }
  };

  if (!job) return <p>Loading job details...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <style>{`
        .job-card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .job-card h2 {
          color: #333;
          margin-bottom: 10px;
        }
        .job-card p {
          color: #555;
          margin: 5px 0;
        }
        .apply-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 20px;
        }
        .apply-input {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          width: 100%;
        }
        .apply-button {
          background: #007bff;
          color: white;
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }
        .apply-button:hover {
          background: #0056b3;
        }
        @media (max-width: 600px) {
          .job-card {
            padding: 15px;
          }
          .apply-input {
            font-size: 14px;
            padding: 10px;
          }
          .apply-button {
            font-size: 14px;
            padding: 10px;
          }
        }
      `}</style>

      <div className="job-card">
        <h2>{job.title}</h2>
        <p>{job.description}</p>
        <p><b>Company:</b> {job.companyName}</p>
        <p><b>Location:</b> {job.location}</p>

        <h3>Apply for this job</h3>
        <form onSubmit={handleApply} className="apply-form">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Your Age"
            value={formData.age}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="text"
            name="resumeLink"
            placeholder="Resume Link (Google Drive / URL)"
            value={formData.resumeLink}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Your Current Location"
            value={formData.location}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="number"
            name="expectedSalary"
            placeholder="Expected Salary (in ₹)"
            value={formData.expectedSalary}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            value={formData.experience}
            onChange={handleChange}
            className="apply-input"
            required
          />
          <button type="submit" className="apply-button">Apply</button>
        </form>

        {message && (
          <p style={{ marginTop: "15px", color: message.includes("✅") ? "green" : "red" }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default JobDetail;
