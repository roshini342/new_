// src/pages/JobListings.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./jobListings.css";

const API_BASE = "http://localhost:5000/api/JobPost"; // Your backend URL

const JobListings = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();
      console.log(data);
      setJobs(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setLoading(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading jobs...</p>;

  if (jobs.length === 0) return <p style={{ textAlign: "center" }}>No jobs available.</p>;

  return (
    <div className="job-listings-container">
      <h2>Job Listings</h2>
      <div className="jobs-grid">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p><strong>Company:</strong> {job.companyName}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p>{job.description.substring(0, 100)}...</p>
            <button onClick={() => navigate(`/jobs/${job.id}`)}>Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobListings;
