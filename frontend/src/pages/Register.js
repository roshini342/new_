import React, { useState } from "react";
import "./Auth.css";

const API_BASE = "http://localhost:5000/api/Auth";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "JobSeeker",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setMessage(
          errorData.errors ? errorData.errors.join(", ") : errorData.message
        );
        setMessageType("error");
        return;
      }

      const data = await response.json();
      setMessage(data.message);
      setMessageType("success");
      setFormData({ fullName: "", email: "", password: "", role: "JobSeeker" });
    } catch (error) {
      console.error("Error during registration:", error);
      setMessage("Something went wrong during registration.");
      setMessageType("error");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <h2>Register</h2>
          <p>Create your account</p>
          {message && (
            <p className={`message ${messageType === "success" ? "success" : "error"}`}>
              {message}
            </p>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="JobSeeker">JobSeeker</option>
              <option value="Employer">Employer</option>
              <option value="Admin">Admin</option>
            </select>
            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
