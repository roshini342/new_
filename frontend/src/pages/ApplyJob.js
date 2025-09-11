import React, { useState } from "react";
import api from "../services/api";

export default function ApplyJob({ jobId }) {
  const [form, setForm] = useState({ name: "", email: "", coverLetter: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    api.post("/JobApplication", { ...form, jobId })
      .then(() => alert("Application submitted!"))
      .catch(err => console.error("Error applying:", err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <textarea name="coverLetter" placeholder="Cover Letter" onChange={handleChange}></textarea>
      <button type="submit">Apply</button>
    </form>
  );
}
